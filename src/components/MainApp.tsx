
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Plus, Search, Calendar, Camera, Mic, FileText, Settings, LogOut } from 'lucide-react';
import MemoryCard from './MemoryCard';
import AddMemoryModal from './AddMemoryModal';
import VoiceRecordingModal from './VoiceRecordingModal';
import EventModal from './EventModal';
import ProfileModal from './ProfileModal';
import { useMemories } from '@/hooks/useMemories';
import { useProfile } from '@/hooks/useProfile';
import { useAuth } from '@/hooks/useAuth';

const MainApp = () => {
  const [currentView, setCurrentView] = useState<'today' | 'memories' | 'you'>('today');
  const [showAddMemory, setShowAddMemory] = useState(false);
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [showEventModal, setShowEventModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const { memories, loading, addMemory } = useMemories();
  const { profile } = useProfile();
  const { signOut } = useAuth();

  const todayDate = new Date().toLocaleDateString('en-US', { 
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const handleAddMemory = async (memory: any) => {
    await addMemory(memory);
  };

  const handleVoiceMemory = async (data: any) => {
    await addMemory({
      title: data.title,
      content: data.content,
      note_type: 'voice',
    });
  };

  const handleEventMemory = async (data: any) => {
    await addMemory(data);
  };

  const renderTodayView = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-lg text-gray-600 dark:text-gray-400 mb-2">{todayDate}</h2>
        <h1 className="text-2xl font-bold text-black dark:text-white">How was your day?</h1>
      </div>

      <Card className="bg-white dark:bg-gray-800 p-6 rounded-2xl">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-10 h-10 bg-black dark:bg-white rounded-full flex items-center justify-center">
            <Plus className="w-5 h-5 text-white dark:text-black" />
          </div>
          <div className="flex-1">
            <Button 
              onClick={() => setShowAddMemory(true)}
              variant="ghost" 
              className="w-full text-left justify-start text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Capture a memory...
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-4 gap-3">
          <Button 
            onClick={() => setShowAddMemory(true)}
            variant="ghost" 
            className="flex flex-col items-center p-4 h-auto space-y-2 hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            <Camera className="w-5 h-5" />
            <span className="text-xs">Photo</span>
          </Button>
          <Button 
            onClick={() => setShowAddMemory(true)}
            variant="ghost" 
            className="flex flex-col items-center p-4 h-auto space-y-2 hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            <FileText className="w-5 h-5" />
            <span className="text-xs">Note</span>
          </Button>
          <Button 
            onClick={() => setShowVoiceModal(true)}
            variant="ghost" 
            className="flex flex-col items-center p-4 h-auto space-y-2 hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            <Mic className="w-5 h-5" />
            <span className="text-xs">Voice</span>
          </Button>
          <Button 
            onClick={() => setShowEventModal(true)}
            variant="ghost" 
            className="flex flex-col items-center p-4 h-auto space-y-2 hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            <Calendar className="w-5 h-5" />
            <span className="text-xs">Event</span>
          </Button>
        </div>
      </Card>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-black dark:text-white">Recent memories</h3>
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <Card key={i} className="bg-white dark:bg-gray-800 p-4 rounded-2xl animate-pulse">
                <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
              </Card>
            ))}
          </div>
        ) : memories.length === 0 ? (
          <Card className="bg-white dark:bg-gray-800 p-8 rounded-2xl text-center">
            <p className="text-gray-500 dark:text-gray-400">No memories yet. Start capturing your moments!</p>
          </Card>
        ) : (
          memories.slice(0, 3).map(memory => (
            <MemoryCard key={memory.id} memory={memory} />
          ))
        )}
      </div>
    </div>
  );

  const renderMemoriesView = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-black dark:text-white">Your memories</h1>
        
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search memories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-gray-100 dark:bg-gray-800 border-0 rounded-2xl"
          />
        </div>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map(i => (
              <Card key={i} className="bg-white dark:bg-gray-800 p-4 rounded-2xl animate-pulse">
                <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
              </Card>
            ))}
          </div>
        ) : (
          memories
            .filter(memory => 
              memory.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              memory.content.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map(memory => (
              <MemoryCard key={memory.id} memory={memory} />
            ))
        )}
        
        {!loading && memories.length === 0 && (
          <Card className="bg-white dark:bg-gray-800 p-8 rounded-2xl text-center">
            <p className="text-gray-500 dark:text-gray-400">No memories found. Start creating some!</p>
          </Card>
        )}
      </div>
    </div>
  );

  const renderYouView = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-black dark:text-white">Your journey</h1>
        <div className="flex space-x-2">
          <Button
            onClick={() => setShowProfileModal(true)}
            variant="outline"
            size="sm"
            className="rounded-xl"
          >
            <Settings className="w-4 h-4" />
          </Button>
          <Button
            onClick={signOut}
            variant="outline"
            size="sm"
            className="rounded-xl text-red-600 hover:text-red-700"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
      
      <Card className="bg-gray-200 dark:bg-gray-800 p-6 rounded-2xl">
        <div className="text-center">
          <div className="w-16 h-16 bg-black dark:bg-white rounded-full flex items-center justify-center mx-auto mb-4">
            <div className="text-white dark:text-black text-2xl">👤</div>
          </div>
          <h2 className="text-xl font-bold text-black dark:text-white mb-2">
            {profile?.username || 'Memory Keeper'}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{memories.length} memories captured</p>
          
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-black dark:text-white">{memories.length}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total memories</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-black dark:text-white">
                {memories.filter(m => m.note_type === 'voice').length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Voice notes</div>
            </div>
          </div>
        </div>
      </Card>

      <Card className="bg-white dark:bg-gray-800 p-6 rounded-2xl">
        <h3 className="font-semibold text-black dark:text-white mb-4">Memory insights</h3>
        <div className="space-y-3">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Most active month: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Memory types: {Object.entries(
              memories.reduce((acc, m) => {
                acc[m.note_type] = (acc[m.note_type] || 0) + 1;
                return acc;
              }, {} as Record<string, number>)
            ).map(([type, count]) => `${count} ${type}`).join(', ') || 'None yet'}
          </div>
        </div>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-md mx-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-black dark:text-white">memory keeper.</h1>
          <Button
            onClick={() => setShowAddMemory(true)}
            className="bg-black dark:bg-white text-white dark:text-black rounded-full w-12 h-12 p-0 hover:bg-gray-800 dark:hover:bg-gray-200"
          >
            <Plus className="w-6 h-6" />
          </Button>
        </div>

        {/* Content */}
        <div className="mb-20">
          {currentView === 'today' && renderTodayView()}
          {currentView === 'memories' && renderMemoriesView()}
          {currentView === 'you' && renderYouView()}
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
          <div className="max-w-md mx-auto flex justify-around py-4">
            <button
              onClick={() => setCurrentView('today')}
              className={`flex flex-col items-center space-y-1 ${
                currentView === 'today' ? 'text-black dark:text-white' : 'text-gray-400'
              }`}
            >
              <div className="text-lg font-medium">today</div>
              {currentView === 'today' && <div className="w-8 h-1 bg-black dark:bg-white rounded"></div>}
            </button>
            <button
              onClick={() => setCurrentView('memories')}
              className={`flex flex-col items-center space-y-1 ${
                currentView === 'memories' ? 'text-black dark:text-white' : 'text-gray-400'
              }`}
            >
              <div className="text-lg font-medium">memories</div>
              {currentView === 'memories' && <div className="w-8 h-1 bg-black dark:bg-white rounded"></div>}
            </button>
            <button
              onClick={() => setCurrentView('you')}
              className={`flex flex-col items-center space-y-1 ${
                currentView === 'you' ? 'text-black dark:text-white' : 'text-gray-400'
              }`}
            >
              <div className="text-lg font-medium">you</div>
              {currentView === 'you' && <div className="w-8 h-1 bg-black dark:bg-white rounded"></div>}
            </button>
          </div>
        </div>
      </div>

      <AddMemoryModal
        isOpen={showAddMemory}
        onClose={() => setShowAddMemory(false)}
        onAddMemory={handleAddMemory}
      />

      <VoiceRecordingModal
        isOpen={showVoiceModal}
        onClose={() => setShowVoiceModal(false)}
        onSave={handleVoiceMemory}
      />

      <EventModal
        isOpen={showEventModal}
        onClose={() => setShowEventModal(false)}
        onSave={handleEventMemory}
      />

      <ProfileModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
      />
    </div>
  );
};

export default MainApp;
