
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mic, Square, Play, Pause, X } from 'lucide-react';
import { useVoiceRecording } from '@/hooks/useVoiceRecording';

interface VoiceRecordingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: { title: string; content: string; audioUrl?: string }) => void;
}

const VoiceRecordingModal = ({ isOpen, onClose, onSave }: VoiceRecordingModalProps) => {
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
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

  const handleSave = async () => {
    if (!title.trim()) return;

    let finalContent = notes.trim() || 'Voice recording';
    
    if (audioUrl) {
      const audioFileUrl = await saveRecording(title, notes);
      if (audioFileUrl) {
        // Include the audio URL in the content so it can be retrieved later
        finalContent = `${finalContent}\n\nAudio: ${audioFileUrl}`;
      }
    }

    onSave({
      title: title.trim(),
      content: finalContent,
    });

    // Reset form
    setTitle('');
    setNotes('');
    clearRecording();
    onClose();
  };

  const handleClose = () => {
    setTitle('');
    setNotes('');
    clearRecording();
    onClose();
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

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md mx-auto rounded-2xl">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-xl font-bold text-black">Voice Recording</DialogTitle>
          <Button
            onClick={handleClose}
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
          >
            <X className="w-4 h-4" />
          </Button>
        </DialogHeader>

        <div className="space-y-6">
          {/* Recording Controls */}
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

          {/* Title Input */}
          <div>
            <Input
              placeholder="Recording title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-gray-100 border-0 rounded-xl"
            />
          </div>

          {/* Notes */}
          <div>
            <Textarea
              placeholder="Add notes about this recording..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="bg-gray-100 border-0 rounded-xl min-h-24 resize-none"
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
              Save Recording
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VoiceRecordingModal;
