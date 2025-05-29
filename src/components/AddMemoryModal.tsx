import { useState, useRef, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Camera, FileText, Mic, Calendar, X, Plus, Upload, Square, Play, Pause } from 'lucide-react';
import { useVoiceRecording } from '@/hooks/useVoiceRecording';

interface AddMemoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddMemory: (memory: any) => void;
  initialType?: 'photo' | 'note' | 'voice' | 'event';
}

const AddMemoryModal = ({ isOpen, onClose, onAddMemory, initialType = 'note' }: AddMemoryModalProps) => {
  const [memoryType, setMemoryType] = useState<'photo' | 'note' | 'voice' | 'event'>(initialType);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('12:00');
  
  const {
    isRecording,
    isPlaying,
    audioUrl,
    duration,
    startRecording,
    stopRecording,
    playRecording,
    stopPlayback,
    saveRecording,
    clearRecording,
  } = useVoiceRecording();

  // Update memoryType when initialType changes
  useEffect(() => {
    setMemoryType(initialType);
  }, [initialType]);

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

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRecord = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const handlePlayback = () => {
    if (isPlaying) {
      stopPlayback();
    } else {
      playRecording();
    }
  };

  const formatDuration = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    return `${minutes}:${(seconds % 60).toString().padStart(2, '0')}`;
  };

  const handleSave = async () => {
    if (!title.trim() || !content.trim()) return;

    let finalContent = content.trim();
    let memoryData: any = {
      title: title.trim(),
      content: finalContent,
      note_type: memoryType,
    };

    // Handle voice recording
    if (memoryType === 'voice' && audioUrl) {
      const audioFileUrl = await saveRecording(title, content);
      if (audioFileUrl) {
        finalContent = `${finalContent}\n\nAudio: ${audioFileUrl}`;
        memoryData.content = finalContent;
      }
    }

    // Handle event data
    if (memoryType === 'event') {
      const eventDateTime = new Date(`${date}T${time}`);
      memoryData.metadata = {
        event_date: eventDateTime.toISOString(),
        tags,
      };
    }

    onAddMemory(memoryData);

    // Reset form
    setTitle('');
    setContent('');
    setTags([]);
    setNewTag('');
    setMemoryType('note');
    setImageFile(null);
    setImagePreview(null);
    setDate(new Date().toISOString().split('T')[0]);
    setTime('12:00');
    clearRecording();
    onClose();
  };

  const handleClose = () => {
    setTitle('');
    setContent('');
    setTags([]);
    setNewTag('');
    setMemoryType('note');
    setImageFile(null);
    setImagePreview(null);
    setDate(new Date().toISOString().split('T')[0]);
    setTime('12:00');
    clearRecording();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md mx-auto rounded-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="text-center">
          <DialogTitle className="text-xl font-bold text-black dark:text-white">Capture Memory</DialogTitle>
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
                    ? 'bg-black dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200' 
                    : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-xs">{label}</span>
              </Button>
            ))}
          </div>

          {/* Photo Upload Section */}
          {memoryType === 'photo' && (
            <div className="space-y-3">
              <label className="block">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-6 text-center cursor-pointer hover:border-gray-400 dark:hover:border-gray-500">
                  {imagePreview ? (
                    <img src={imagePreview} alt="Preview" className="w-full h-32 object-cover rounded-lg" />
                  ) : (
                    <>
                      <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-500 dark:text-gray-400">Click to upload photo</p>
                    </>
                  )}
                </div>
              </label>
            </div>
          )}

          {/* Voice Recording Section */}
          {memoryType === 'voice' && (
            <div className="space-y-3">
              <div className="text-center">
                <div className="flex justify-center items-center space-x-4 mb-4">
                  <Button
                    onClick={handleRecord}
                    className={`w-16 h-16 rounded-full ${
                      isRecording 
                        ? 'bg-red-500 hover:bg-red-600' 
                        : 'bg-black hover:bg-gray-800'
                    } text-white`}
                  >
                    {isRecording ? <Square className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                  </Button>
                  
                  {audioUrl && (
                    <Button
                      onClick={handlePlayback}
                      variant="outline"
                      className="w-12 h-12 rounded-full"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </Button>
                  )}
                </div>

                {isRecording && (
                  <p className="text-red-500 font-medium">Recording...</p>
                )}

                {audioUrl && (
                  <p className="text-gray-600">
                    Duration: {formatDuration(duration)}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Event Date/Time Section */}
          {memoryType === 'event' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Date</label>
                <Input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="bg-gray-100 dark:bg-gray-800 border-0 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Time</label>
                <Input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="bg-gray-100 dark:bg-gray-800 border-0 rounded-xl text-sm"
                />
              </div>
            </div>
          )}

          {/* Title Input */}
          <div>
            <Input
              placeholder="Memory title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-gray-100 dark:bg-gray-800 border-0 rounded-xl text-sm"
            />
          </div>

          {/* Content Input */}
          <div>
            <Textarea
              placeholder={
                memoryType === 'event' ? 'Event description...' :
                memoryType === 'voice' ? 'Add notes about this recording...' :
                'Describe this memory...'
              }
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="bg-gray-100 dark:bg-gray-800 border-0 rounded-xl text-sm min-h-24 resize-none"
            />
          </div>

          {/* Tags Section */}
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Input
                placeholder="Add a tag..."
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTag()}
                className="bg-gray-100 dark:bg-gray-800 border-0 rounded-xl text-sm"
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
                  className="text-xs bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 pr-1"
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
              onClick={handleClose}
              variant="outline"
              className="flex-1 rounded-xl"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={!title.trim() || !content.trim()}
              className="flex-1 bg-black dark:bg-white text-white dark:text-black rounded-xl hover:bg-gray-800 dark:hover:bg-gray-200 disabled:bg-gray-400"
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
