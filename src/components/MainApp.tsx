
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar, Home, User, Plus, Search, BarChart3, Settings } from 'lucide-react';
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
  const [searchQuery, setSearchQuery] = useState('');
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

  const filteredMemories = memories.filter(memory =>
    memory.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    memory.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          {activeTab === 'memories' && (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search memories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-xl bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
          )}
          {activeTab === 'you' && (
            <Button
              onClick={() => setShowProfileModal(true)}
              variant="outline"
              size="sm"
              className="rounded-xl"
            >
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 pb-24">
        {activeTab === 'today' && (
          <div>
            {/* Today Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl text-center">
                <div className="text-2xl font-bold text-black dark:text-white">{todayMemories.length}</div>
                <div className="text-sm text-gray-500">Today</div>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl text-center">
                <div className="text-2xl font-bold text-black dark:text-white">{memories.length}</div>
                <div className="text-sm text-gray-500">Total</div>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl text-center">
                <BarChart3 className="w-6 h-6 mx-auto text-gray-500 mb-1" />
                <div className="text-sm text-gray-500">Analytics</div>
              </div>
            </div>

            {/* Recent Memories */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-black dark:text-white mb-4">Recent Memories</h3>
              {loading ? (
                <div className="text-center py-8">
                  <div className="w-8 h-8 bg-black dark:bg-white rounded-full animate-pulse mx-auto mb-4"></div>
                  <p className="text-gray-600 dark:text-gray-400">Loading memories...</p>
                </div>
              ) : todayMemories.length > 0 ? (
                <div className="space-y-4">
                  {todayMemories.slice(0, 3).map((memory) => (
                    <MemoryCard key={memory.id} memory={memory} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-2xl">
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

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <Button
                onClick={() => handleAddMemory('photo')}
                variant="outline"
                className="h-16 rounded-2xl flex items-center justify-center space-x-3"
              >
                <Camera className="w-5 h-5" />
                <span>Quick Photo</span>
              </Button>
              <Button
                onClick={() => handleAddMemory('voice')}
                variant="outline"
                className="h-16 rounded-2xl flex items-center justify-center space-x-3"
              >
                <Mic className="w-5 h-5" />
                <span>Voice Note</span>
              </Button>
            </div>
          </div>
        )}

        {activeTab === 'memories' && (
          <div>
            {loading ? (
              <div className="text-center py-8">
                <div className="w-8 h-8 bg-black dark:bg-white rounded-full animate-pulse mx-auto mb-4"></div>
                <p className="text-gray-600 dark:text-gray-400">Loading memories...</p>
              </div>
            ) : filteredMemories.length > 0 ? (
              <div className="space-y-4">
                {filteredMemories.map((memory) => (
                  <MemoryCard key={memory.id} memory={memory} />
                ))}
              </div>
            ) : searchQuery ? (
              <div className="text-center py-12">
                <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-black dark:text-white mb-2">No results found</h3>
                <p className="text-gray-600 dark:text-gray-400">Try searching with different keywords</p>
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
            {/* Profile Summary */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl">
              <h3 className="text-lg font-semibold text-black dark:text-white mb-4">Profile Summary</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-black dark:text-white">{memories.length}</div>
                  <div className="text-sm text-gray-500">Total Memories</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-black dark:text-white">
                    {memories.filter(m => m.note_type === 'photo').length}
                  </div>
                  <div className="text-sm text-gray-500">Photos</div>
                </div>
              </div>
            </div>

            {/* Account Settings */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl">
              <h3 className="text-lg font-semibold text-black dark:text-white mb-4">Account</h3>
              <div className="space-y-3">
                <Button
                  onClick={() => setShowProfileModal(true)}
                  variant="outline"
                  className="w-full justify-start rounded-xl"
                >
                  <Settings className="w-4 h-4 mr-3" />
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

            {/* Memory Types */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl">
              <h3 className="text-lg font-semibold text-black dark:text-white mb-4">Memory Types</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                  <FileText className="w-5 h-5 text-gray-600" />
                  <div>
                    <div className="font-medium text-black dark:text-white">
                      {memories.filter(m => m.note_type === 'note').length}
                    </div>
                    <div className="text-sm text-gray-500">Notes</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                  <Mic className="w-5 h-5 text-gray-600" />
                  <div>
                    <div className="font-medium text-black dark:text-white">
                      {memories.filter(m => m.note_type === 'voice').length}
                    </div>
                    <div className="text-sm text-gray-500">Voice</div>
                  </div>
                </div>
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
