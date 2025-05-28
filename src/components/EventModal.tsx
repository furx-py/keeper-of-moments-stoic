
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Calendar, X, Plus } from 'lucide-react';

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
}

const EventModal = ({ isOpen, onClose, onSave }: EventModalProps) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('12:00');
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleSave = () => {
    if (!title.trim() || !content.trim()) return;

    const eventDateTime = new Date(`${date}T${time}`);
    
    onSave({
      title: title.trim(),
      content: content.trim(),
      note_type: 'event',
      metadata: {
        event_date: eventDateTime.toISOString(),
        tags,
      }
    });

    // Reset form
    setTitle('');
    setContent('');
    setDate(new Date().toISOString().split('T')[0]);
    setTime('12:00');
    setTags([]);
    setNewTag('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto rounded-2xl">
        <DialogHeader className="text-center">
          <DialogTitle className="text-xl font-bold text-black">Create Event</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Event Icon */}
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
              <Calendar className="w-8 h-8 text-purple-600" />
            </div>
          </div>

          {/* Title Input */}
          <div>
            <Input
              placeholder="Event title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-gray-100 border-0 rounded-xl text-sm"
            />
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Date</label>
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-gray-100 border-0 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Time</label>
              <Input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="bg-gray-100 border-0 rounded-xl text-sm"
              />
            </div>
          </div>

          {/* Description Input */}
          <div>
            <Textarea
              placeholder="Event description..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="bg-gray-100 border-0 rounded-xl text-sm min-h-24 resize-none"
            />
          </div>

          {/* Tags */}
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Input
                placeholder="Add a tag..."
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTag()}
                className="bg-gray-100 border-0 rounded-xl text-sm"
              />
              <Button
                onClick={addTag}
                variant="outline"
                size="sm"
                className="rounded-xl"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-1">
              {tags.map((tag, index) => (
                <Badge 
                  key={index} 
                  variant="secondary" 
                  className="text-xs bg-purple-100 text-purple-700 pr-1"
                >
                  {tag}
                  <button 
                    onClick={() => removeTag(tag)}
                    className="ml-1 hover:text-red-500"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button
              onClick={onClose}
              variant="outline"
              className="flex-1 rounded-xl"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={!title.trim() || !content.trim()}
              className="flex-1 bg-black text-white rounded-xl hover:bg-gray-800 disabled:bg-gray-400"
            >
              Save Event
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EventModal;
