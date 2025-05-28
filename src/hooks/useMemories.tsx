
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from '@/hooks/use-toast';

export interface Memory {
  id: string;
  title: string;
  content: string;
  note_type: 'photo' | 'note' | 'voice' | 'event';
  created_at: string;
  updated_at: string;
  user_id: string;
  completed?: boolean;
  smart_answer?: string;
  smart_question?: string;
}

export const useMemories = () => {
  const [memories, setMemories] = useState<Memory[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchMemories = async () => {
    if (!user) return;
    
    try {
      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      // Filter and map data to ensure valid note_type
      const validMemories = (data || [])
        .filter(item => item.note_type && ['photo', 'note', 'voice', 'event'].includes(item.note_type))
        .map(item => ({
          id: item.id,
          title: item.title,
          content: item.content || '',
          note_type: item.note_type as 'photo' | 'note' | 'voice' | 'event',
          created_at: item.created_at || '',
          updated_at: item.updated_at || '',
          user_id: item.user_id || '',
          completed: item.completed || false,
          smart_answer: item.smart_answer || undefined,
          smart_question: item.smart_question || undefined
        }));
      
      setMemories(validMemories);
    } catch (error) {
      console.error('Error fetching memories:', error);
      toast({
        title: "Error",
        description: "Failed to load memories",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const addMemory = async (memory: Omit<Memory, 'id' | 'created_at' | 'updated_at' | 'user_id'>) => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('notes')
        .insert([{
          ...memory,
          user_id: user.id,
        }])
        .select()
        .single();

      if (error) throw error;
      
      // Type the returned data properly
      const newMemory: Memory = {
        id: data.id,
        title: data.title,
        content: data.content || '',
        note_type: data.note_type as 'photo' | 'note' | 'voice' | 'event',
        created_at: data.created_at || '',
        updated_at: data.updated_at || '',
        user_id: data.user_id || '',
        completed: data.completed || false,
        smart_answer: data.smart_answer || undefined,
        smart_question: data.smart_question || undefined
      };
      
      setMemories(prev => [newMemory, ...prev]);
      
      // Track analytics
      await supabase
        .from('analytics_data')
        .insert({
          user_id: user.id,
          metric_type: 'memory_created',
          value: 1,
          metadata: { type: memory.note_type }
        });

      toast({
        title: "Success",
        description: "Memory saved successfully",
      });
      
      return newMemory;
    } catch (error) {
      console.error('Error adding memory:', error);
      toast({
        title: "Error",
        description: "Failed to save memory",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetchMemories();
  }, [user]);

  return {
    memories,
    loading,
    addMemory,
    fetchMemories,
  };
};
