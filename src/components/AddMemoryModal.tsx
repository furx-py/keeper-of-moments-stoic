
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Camera, FileText, Mic, Calendar, X, Plus } from 'lucide-react';

interface AddMemoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddMemory: (memory: any) => void;
}

const AddMemoryModal = ({ isOpen, onClose, onAddMemory }: AddMemoryModalProps) => {
  const [memoryType, setMemoryType] = useState<'photo' | 'note' | 'voice' | 'event'>('note');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');

  const memoryTypes = [
    { type: 'note' as const, icon: FileText, label: 'Note' },
    { type: 'photo' as const, icon: Camera, label: 'Photo' },
    { type: 'voice' as const, icon: Mic, label: 'Voice' },
    { type: 'event' as const, icon: Calendar, label: 'Event' }
  ];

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

    onAddMemory({
      title: title.trim(),
      content: content.trim(),
      type: memoryType,
      tags,
      image: memoryType === 'photo' ? '/placeholder.svg' : null
    });

    // Reset form
    setTitle('');
    setContent('');
    setTags([]);
    setNewTag('');
    setMemoryType('note');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto rounded-2xl">
        <DialogHeader className="text-center">
          <DialogTitle className="text-xl font-bold text-black">Capture Memory</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Memory Type Selection */}
          <div className="grid grid-cols-4 gap-2">
            {memoryTypes.map(({ type, icon: Icon, label }) => (
              <Button
                key={type}
                variant={memoryType === type ? 'default' : 'outline'}
                onClick={() => setMemoryType(type)}
                className={`flex flex-col items-center p-3 h-auto space-y-1 ${
                  memoryType === type 
                    ? 'bg-black text-white hover:bg-gray-800' 
                    : 'hover:bg-gray-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-xs">{label}</span>
              </Button>
            ))}
          </div>

          {/* Title Input */}
          <div>
            <Input
              placeholder="Memory title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-gray-100 border-0 rounded-xl text-sm"
            />
          </div>

          {/* Content Input */}
          <div>
            <Textarea
              placeholder="Describe this memory..."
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
                  className="text-xs bg-gray-200 text-gray-700 pr-1"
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
              Save Memory
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddMemoryModal;
