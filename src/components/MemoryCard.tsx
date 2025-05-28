
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Camera, FileText, Mic, Calendar } from 'lucide-react';

interface Memory {
  id: string;
  title: string;
  content: string;
  date: string;
  type: 'photo' | 'note' | 'voice' | 'event';
  tags: string[];
  image?: string | null;
}

interface MemoryCardProps {
  memory: Memory;
}

const MemoryCard = ({ memory }: MemoryCardProps) => {
  const getTypeIcon = () => {
    switch (memory.type) {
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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <Card className="bg-white p-4 rounded-2xl hover:shadow-md transition-shadow">
      <div className="flex items-start space-x-3">
        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
          {getTypeIcon()}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-black text-sm truncate">{memory.title}</h3>
            <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
              {formatDate(memory.date)}
            </span>
          </div>
          
          {memory.image && (
            <div className="mb-3">
              <img 
                src={memory.image} 
                alt={memory.title}
                className="w-full h-32 object-cover rounded-lg"
              />
            </div>
          )}
          
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{memory.content}</p>
          
          <div className="flex flex-wrap gap-1">
            {memory.tags.map((tag, index) => (
              <Badge 
                key={index} 
                variant="secondary" 
                className="text-xs bg-gray-100 text-gray-700 hover:bg-gray-200"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default MemoryCard;
