
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mic, Square, Play, Pause, Save, Trash2 } from 'lucide-react';
import { useVoiceRecording } from '@/hooks/useVoiceRecording';

interface VoiceRecordingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: { title: string; content: string; audioUrl?: string }) => void;
}

const VoiceRecordingModal = ({ isOpen, onClose, onSave }: VoiceRecordingModalProps) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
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

  const formatDuration = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleSave = async () => {
    if (!title.trim()) return;

    let audioUrl: string | undefined;
    if (audioUrl) {
      audioUrl = await saveRecording(title, content);
    }

    onSave({
      title: title.trim(),
      content: content.trim() || 'Voice recording',
      audioUrl,
    });

    // Reset form
    setTitle('');
    setContent('');
    clearRecording();
    onClose();
  };

  const handleClose = () => {
    clearRecording();
    setTitle('');
    setContent('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md mx-auto rounded-2xl">
        <DialogHeader className="text-center">
          <DialogTitle className="text-xl font-bold text-black">Voice Recording</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Recording Controls */}
          <div className="bg-gray-100 rounded-2xl p-6 text-center">
            <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
              <Mic className="w-8 h-8 text-white" />
            </div>
            
            {audioUrl && (
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">
                  Duration: {formatDuration(duration)}
                </p>
              </div>
            )}

            <div className="flex justify-center space-x-3">
              {!isRecording && !audioUrl && (
                <Button
                  onClick={startRecording}
                  className="bg-red-500 text-white rounded-full w-16 h-16 p-0 hover:bg-red-600"
                >
                  <Mic className="w-6 h-6" />
                </Button>
              )}

              {isRecording && (
                <Button
                  onClick={stopRecording}
                  className="bg-gray-800 text-white rounded-full w-16 h-16 p-0 hover:bg-gray-900"
                >
                  <Square className="w-6 h-6" />
                </Button>
              )}

              {audioUrl && !isRecording && (
                <>
                  <Button
                    onClick={isPlaying ? stopPlayback : playRecording}
                    className="bg-green-500 text-white rounded-full w-12 h-12 p-0 hover:bg-green-600"
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </Button>
                  <Button
                    onClick={clearRecording}
                    variant="outline"
                    className="rounded-full w-12 h-12 p-0"
                  >
                    <Trash2 className="w-5 h-5" />
                  </Button>
                </>
              )}
            </div>

            {isRecording && (
              <p className="text-sm text-red-500 mt-2 animate-pulse">Recording...</p>
            )}
          </div>

          {/* Title Input */}
          <div>
            <Input
              placeholder="Recording title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-gray-100 border-0 rounded-xl text-sm"
            />
          </div>

          {/* Notes Input */}
          <div>
            <Textarea
              placeholder="Add notes about this recording..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="bg-gray-100 border-0 rounded-xl text-sm min-h-24 resize-none"
            />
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
              disabled={!title.trim()}
              className="flex-1 bg-black text-white rounded-xl hover:bg-gray-800 disabled:bg-gray-400"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Recording
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VoiceRecordingModal;
