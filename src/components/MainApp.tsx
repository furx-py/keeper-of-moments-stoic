
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Search, Calendar, Camera, Mic, FileText } from 'lucide-react';
import MemoryCard from './MemoryCard';
import AddMemoryModal from './AddMemoryModal';

// Mock data - in real app this would come from database
const mockMemories = [
  {
    id: '1',
    title: 'First day at new job',
    content: 'Feeling excited and nervous about this new chapter in my career.',
    date: '2024-01-15',
    type: 'note' as const,
    tags: ['work', 'milestone'],
    image: null
  },
  {
    id: '2',
    title: 'Weekend at the beach',
    content: 'Perfect sunny day with family. The kids loved building sandcastles.',
    date: '2024-01-20',
    type: 'photo' as const,
    tags: ['family', 'vacation'],
    image: '/placeholder.svg'
  }
];

const MainApp = () => {
  const [currentView, setCurrentView] = useState<'today' | 'memories' | 'you'>('today');
  const [showAddMemory, setShowAddMemory] = useState(false);
  const [memories, setMemories] = useState(mockMemories);
  const [searchQuery, setSearchQuery] = useState('');

  const todayDate = new Date().toLocaleDateString('en-US', { 
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const addMemory = (memory: any) => {
    const newMemory = {
      ...memory,
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0]
    };
    setMemories(prev => [newMemory, ...prev]);
  };

  const renderTodayView = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-lg text-gray-600 mb-2">{todayDate}</h2>
        <h1 className="text-2xl font-bold text-black">How was your day?</h1>
      </div>

      <Card className="bg-white p-6 rounded-2xl">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
            <Plus className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <Button 
              onClick={() => setShowAddMemory(true)}
              variant="ghost" 
              className="w-full text-left justify-start text-gray-500 hover:bg-gray-50"
            >
              Capture a memory...
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-4 gap-3">
          <Button 
            onClick={() => setShowAddMemory(true)}
            variant="ghost" 
            className="flex flex-col items-center p-4 h-auto space-y-2 hover:bg-gray-50"
          >
            <Camera className="w-5 h-5" />
            <span className="text-xs">Photo</span>
          </Button>
          <Button 
            onClick={() => setShowAddMemory(true)}
            variant="ghost" 
            className="flex flex-col items-center p-4 h-auto space-y-2 hover:bg-gray-50"
          >
            <FileText className="w-5 h-5" />
            <span className="text-xs">Note</span>
          </Button>
          <Button 
            onClick={() => setShowAddMemory(true)}
            variant="ghost" 
            className="flex flex-col items-center p-4 h-auto space-y-2 hover:bg-gray-50"
          >
            <Mic className="w-5 h-5" />
            <span className="text-xs">Voice</span>
          </Button>
          <Button 
            onClick={() => setShowAddMemory(true)}
            variant="ghost" 
            className="flex flex-col items-center p-4 h-auto space-y-2 hover:bg-gray-50"
          >
            <Calendar className="w-5 h-5" />
            <span className="text-xs">Event</span>
          </Button>
        </div>
      </Card>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-black">Recent memories</h3>
        {memories.slice(0, 3).map(memory => (
          <MemoryCard key={memory.id} memory={memory} />
        ))}
      </div>
    </div>
  );

  const renderMemoriesView = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-black">Your memories</h1>
        
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search memories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-gray-100 border-0 rounded-2xl"
          />
        </div>
      </div>

      <div className="space-y-4">
        {memories
          .filter(memory => 
            memory.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            memory.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
            memory.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
          )
          .map(memory => (
            <MemoryCard key={memory.id} memory={memory} />
          ))}
      </div>
    </div>
  );

  const renderYouView = () => (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-black">Your journey</h1>
      
      <Card className="bg-gray-200 p-6 rounded-2xl">
        <div className="text-center">
          <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
            <div className="text-white text-2xl">👤</div>
          </div>
          <h2 className="text-xl font-bold text-black mb-2">Memory Keeper</h2>
          <p className="text-gray-600 mb-4">{memories.length} memories captured</p>
          
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-black">{memories.length}</div>
              <div className="text-sm text-gray-600">Total memories</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-black">
                {new Set(memories.flatMap(m => m.tags)).size}
              </div>
              <div className="text-sm text-gray-600">Tags used</div>
            </div>
          </div>
        </div>
      </Card>

      <Card className="bg-white p-6 rounded-2xl">
        <h3 className="font-semibold text-black mb-4">Memory insights</h3>
        <div className="space-y-3">
          <div className="text-sm text-gray-600">
            Most active month: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </div>
          <div className="text-sm text-gray-600">
            Favorite tags: {memories.flatMap(m => m.tags).slice(0, 3).join(', ')}
          </div>
        </div>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-black">memory keeper.</h1>
          <Button
            onClick={() => setShowAddMemory(true)}
            className="bg-black text-white rounded-full w-12 h-12 p-0 hover:bg-gray-800"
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
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
          <div className="max-w-md mx-auto flex justify-around py-4">
            <button
              onClick={() => setCurrentView('today')}
              className={`flex flex-col items-center space-y-1 ${
                currentView === 'today' ? 'text-black' : 'text-gray-400'
              }`}
            >
              <div className="text-lg font-medium">today</div>
              {currentView === 'today' && <div className="w-8 h-1 bg-black rounded"></div>}
            </button>
            <button
              onClick={() => setCurrentView('memories')}
              className={`flex flex-col items-center space-y-1 ${
                currentView === 'memories' ? 'text-black' : 'text-gray-400'
              }`}
            >
              <div className="text-lg font-medium">memories</div>
              {currentView === 'memories' && <div className="w-8 h-1 bg-black rounded"></div>}
            </button>
            <button
              onClick={() => setCurrentView('you')}
              className={`flex flex-col items-center space-y-1 ${
                currentView === 'you' ? 'text-black' : 'text-gray-400'
              }`}
            >
              <div className="text-lg font-medium">you</div>
              {currentView === 'you' && <div className="w-8 h-1 bg-black rounded"></div>}
            </button>
          </div>
        </div>
      </div>

      <AddMemoryModal
        isOpen={showAddMemory}
        onClose={() => setShowAddMemory(false)}
        onAddMemory={addMemory}
      />
    </div>
  );
};

export default MainApp;
