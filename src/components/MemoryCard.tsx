
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Camera, FileText, Mic, Calendar } from 'lucide-react';

interface Memory {
  id: string;
  title: string;
  content: string;
  created_at: string;
  note_type: 'photo' | 'note' | 'voice' | 'event';
}

interface MemoryCardProps {
  memory: Memory;
}

const MemoryCard = ({ memory }: MemoryCardProps) => {
  const getTypeIcon = () => {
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
        return 'bg-blue-100 text-blue-600';
      case 'note':
        return 'bg-gray-100 text-gray-600';
      case 'voice':
        return 'bg-red-100 text-red-600';
      case 'event':
        return 'bg-purple-100 text-purple-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <Card className="bg-white dark:bg-gray-800 p-4 rounded-2xl hover:shadow-md transition-shadow">
      <div className="flex items-start space-x-3">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${getTypeColor()}`}>
          {getTypeIcon()}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-black dark:text-white text-sm truncate">{memory.title}</h3>
            <span className="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0 ml-2">
              {formatDate(memory.created_at)}
            </span>
          </div>
          
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{memory.content}</p>
          
          <div className="flex items-center justify-between">
            <Badge 
              variant="secondary" 
              className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
            >
              {memory.note_type}
            </Badge>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default MemoryCard;
