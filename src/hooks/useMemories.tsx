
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
      setMemories(data || []);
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
      
      setMemories(prev => [data, ...prev]);
      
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
      
      return data;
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
