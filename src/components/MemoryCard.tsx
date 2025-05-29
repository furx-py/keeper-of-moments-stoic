
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Memory } from '@/hooks/useMemories';
import { Camera, FileText, Mic, Calendar, Play, Pause, BarChart3 } from 'lucide-react';
import { useState, useRef } from 'react';

interface MemoryCardProps {
  memory: Memory;
}

const MemoryCard = ({ memory }: MemoryCardProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const getIcon = () => {
    switch (memory.note_type) {
      case 'photo':
        return <Camera className="w-4 h-4" />;
      case 'note':
        return <FileText className="w-4 h-4" />;
      case 'voice':
        return <Mic className="w-4 h-4" />;
      case 'event':
        return <Calendar className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeColor = () => {
    switch (memory.note_type) {
      case 'photo':
        return 'bg-blue-100 text-blue-800';
      case 'note':
        return 'bg-green-100 text-green-800';
      case 'voice':
        return 'bg-red-100 text-red-800';
      case 'event':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handlePlayVoice = () => {
    // Extract audio URL from content - look for Audio: prefix
    const audioUrlMatch = memory.content.match(/Audio:\s*(https?:\/\/[^\s\n]+)/);
    const audioUrl = audioUrlMatch ? audioUrlMatch[1] : null;
    
    console.log('Attempting to play audio:', audioUrl);
    
    if (!audioUrl) {
      console.log('No audio URL found in memory content');
      return;
    }

    if (isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      setIsPlaying(false);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      audio.onended = () => setIsPlaying(false);
      audio.onerror = (e) => {
        console.error('Error playing audio:', e);
        setIsPlaying(false);
      };
      audio.onloadstart = () => console.log('Audio loading started');
      audio.oncanplay = () => console.log('Audio can play');
      audio.play().then(() => {
        console.log('Audio started playing');
        setIsPlaying(true);
      }).catch(e => {
        console.error('Failed to play audio:', e);
        setIsPlaying(false);
      });
    }
  };

  const toggleAnalytics = () => {
    setShowAnalytics(!showAnalytics);
  };

  // Check if this voice memory has an audio URL
  const hasAudioUrl = memory.note_type === 'voice' && memory.content.includes('Audio:');

  // Get display content (without the Audio: URL part for voice memories)
  const getDisplayContent = () => {
    if (memory.note_type === 'voice' && hasAudioUrl) {
      // Remove the Audio: URL part from display
      return memory.content.split('\n\nAudio:')[0] || 'Voice recording';
    }
    return memory.content;
  };

  return (
    <Card className="bg-white dark:bg-gray-800 p-4 rounded-2xl hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Badge className={`${getTypeColor()} flex items-center space-x-1`}>
            {getIcon()}
            <span className="capitalize">{memory.note_type}</span>
          </Badge>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {formatDate(memory.created_at)}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          {hasAudioUrl && (
            <Button
              onClick={handlePlayVoice}
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </Button>
          )}
          <Button
            onClick={toggleAnalytics}
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
          >
            <BarChart3 className="w-4 h-4" />
          </Button>
        </div>
      </div>
      
      <h3 className="font-semibold text-black dark:text-white mb-2">{memory.title}</h3>
      
      {getDisplayContent() && (
        <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-3">
          {getDisplayContent()}
        </p>
      )}

      {memory.smart_question && (
        <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-xl mb-3">
          <p className="text-sm text-blue-700 dark:text-blue-300 font-medium mb-1">
            Smart Question:
          </p>
          <p className="text-sm text-blue-600 dark:text-blue-400">
            {memory.smart_question}
          </p>
        </div>
      )}

      {memory.smart_answer && (
        <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-xl mb-3">
          <p className="text-sm text-green-700 dark:text-green-300 font-medium mb-1">
            Smart Answer:
          </p>
          <p className="text-sm text-green-600 dark:text-green-400">
            {memory.smart_answer}
          </p>
        </div>
      )}

      {showAnalytics && (
        <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Memory Analytics
          </h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-gray-500 dark:text-gray-400">Created:</span>
              <span className="ml-1 text-gray-700 dark:text-gray-300">
                {formatDate(memory.created_at)}
              </span>
            </div>
            <div>
              <span className="text-gray-500 dark:text-gray-400">Type:</span>
              <span className="ml-1 text-gray-700 dark:text-gray-300 capitalize">
                {memory.note_type}
              </span>
            </div>
            <div>
              <span className="text-gray-500 dark:text-gray-400">Words:</span>
              <span className="ml-1 text-gray-700 dark:text-gray-300">
                {getDisplayContent()?.split(' ').length || 0}
              </span>
            </div>
            <div>
              <span className="text-gray-500 dark:text-gray-400">Status:</span>
              <span className="ml-1 text-gray-700 dark:text-gray-300">
                {memory.completed ? 'Complete' : 'Active'}
              </span>
            </div>
            {hasAudioUrl && (
              <div className="col-span-2">
                <span className="text-gray-500 dark:text-gray-400">Audio:</span>
                <span className="ml-1 text-gray-700 dark:text-gray-300">Available</span>
              </div>
            )}
          </div>
        </div>
      )}
    </Card>
  );
};

export default MemoryCard;
