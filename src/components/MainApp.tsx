
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar, Home, User, Plus } from 'lucide-react';
import { useMemories } from '@/hooks/useMemories';
import { useAuth } from '@/hooks/useAuth';
import MemoryCard from './MemoryCard';
import AddMemoryModal from './AddMemoryModal';
import ProfileModal from './ProfileModal';
import QuickAddMenu from './QuickAddMenu';

const MainApp = () => {
  const [activeTab, setActiveTab] = useState<'today' | 'memories' | 'you'>('today');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [memoryType, setMemoryType] = useState<'photo' | 'note' | 'voice' | 'event'>('note');
  const { memories, loading, addMemory } = useMemories();
  const { signOut } = useAuth();

  const handleAddMemory = (type: 'photo' | 'note' | 'voice' | 'event') => {
    setMemoryType(type);
    setShowAddModal(true);
  };

  const handleSaveMemory = async (memoryData: any) => {
    await addMemory(memoryData);
    setShowAddModal(false);
  };

  const todayMemories = memories.filter(memory => {
    const today = new Date().toDateString();
    const memoryDate = new Date(memory.created_at).toDateString();
    return today === memoryDate;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-black dark:text-white">
            {activeTab === 'today' && 'Today'}
            {activeTab === 'memories' && 'Memories'}
            {activeTab === 'you' && 'Profile'}
          </h1>
          {activeTab === 'you' && (
            <Button
              onClick={() => setShowProfileModal(true)}
              variant="outline"
              size="sm"
              className="rounded-xl"
            >
              Edit Profile
            </Button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 pb-24">
        {activeTab === 'today' && (
          <div>
            {loading ? (
              <div className="text-center py-8">
                <div className="w-8 h-8 bg-black dark:bg-white rounded-full animate-pulse mx-auto mb-4"></div>
                <p className="text-gray-600 dark:text-gray-400">Loading memories...</p>
              </div>
            ) : todayMemories.length > 0 ? (
              <div className="space-y-4">
                {todayMemories.map((memory) => (
                  <MemoryCard key={memory.id} memory={memory} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Calendar className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-black dark:text-white mb-2">No memories today</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">Start capturing your day!</p>
                <Button
                  onClick={() => handleAddMemory('note')}
                  className="bg-black dark:bg-white text-white dark:text-black rounded-xl hover:bg-gray-800 dark:hover:bg-gray-200"
                >
                  Add Your First Memory
                </Button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'memories' && (
          <div>
            {loading ? (
              <div className="text-center py-8">
                <div className="w-8 h-8 bg-black dark:bg-white rounded-full animate-pulse mx-auto mb-4"></div>
                <p className="text-gray-600 dark:text-gray-400">Loading memories...</p>
              </div>
            ) : memories.length > 0 ? (
              <div className="space-y-4">
                {memories.map((memory) => (
                  <MemoryCard key={memory.id} memory={memory} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Calendar className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-black dark:text-white mb-2">No memories yet</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">Start your memory journey!</p>
                <Button
                  onClick={() => handleAddMemory('note')}
                  className="bg-black dark:bg-white text-white dark:text-black rounded-xl hover:bg-gray-800 dark:hover:bg-gray-200"
                >
                  Create Your First Memory
                </Button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'you' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl">
              <h3 className="text-lg font-semibold text-black dark:text-white mb-4">Account</h3>
              <div className="space-y-3">
                <Button
                  onClick={() => setShowProfileModal(true)}
                  variant="outline"
                  className="w-full justify-start rounded-xl"
                >
                  Edit Profile
                </Button>
                <Button
                  onClick={signOut}
                  variant="outline"
                  className="w-full justify-start rounded-xl text-red-600 border-red-200 hover:bg-red-50"
                >
                  Sign Out
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Add Menu */}
      {(activeTab === 'today' || activeTab === 'memories' || activeTab === 'you') && (
        <div className="fixed bottom-24 right-6 z-30">
          <QuickAddMenu onAddMemory={handleAddMemory} />
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-6 py-4">
        <div className="flex justify-around">
          <Button
            onClick={() => setActiveTab('today')}
            variant="ghost"
            className={`flex flex-col items-center space-y-1 ${
              activeTab === 'today' ? 'text-black dark:text-white' : 'text-gray-400'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-xs">Today</span>
          </Button>
          
          <Button
            onClick={() => setActiveTab('memories')}
            variant="ghost"
            className={`flex flex-col items-center space-y-1 ${
              activeTab === 'memories' ? 'text-black dark:text-white' : 'text-gray-400'
            }`}
          >
            <Calendar className="w-5 h-5" />
            <span className="text-xs">Memories</span>
          </Button>
          
          <Button
            onClick={() => setActiveTab('you')}
            variant="ghost"
            className={`flex flex-col items-center space-y-1 ${
              activeTab === 'you' ? 'text-black dark:text-white' : 'text-gray-400'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-xs">You</span>
          </Button>
        </div>
      </div>

      {/* Modals */}
      <AddMemoryModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAddMemory={handleSaveMemory}
        initialType={memoryType}
      />

      <ProfileModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
      />
    </div>
  );
};

export default MainApp;
