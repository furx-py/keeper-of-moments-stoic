
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface WelcomeScreenProps {
  onStartJourney: () => void;
}

const WelcomeScreen = ({ onStartJourney }: WelcomeScreenProps) => {
  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-bold text-black mb-8">memory keeper.</h1>
        </div>

        {/* Main Card - Updated design */}
        <Card className="bg-gray-200 p-8 rounded-3xl mb-12 relative overflow-hidden">
          {/* Bookmark icon */}
          <div className="absolute top-0 right-8 w-6 h-12 bg-black" 
               style={{ clipPath: 'polygon(0 0, 100% 0, 100% 80%, 50% 60%, 0 80%)' }}>
          </div>
          
          <div className="text-center">
            <h2 className="text-3xl font-bold text-black mb-8">Capture Life</h2>
            <p className="text-lg text-black/80 mb-12 leading-relaxed px-4">
              Your digital scrapbook for memories, moments, and milestones. 
              Organize your life's journey with photos, notes, and reflections.
            </p>
            
            <Button 
              onClick={onStartJourney}
              className="bg-black text-white rounded-full px-12 py-4 text-lg font-medium hover:bg-gray-800 transition-colors w-full"
            >
              start your memory journey
            </Button>
          </div>
        </Card>

        {/* Features Section - Updated layout */}
        <div className="space-y-8">
          <h3 className="text-2xl font-bold text-black">features.</h3>
          
          <div className="grid grid-cols-2 gap-6">
            <Card className="bg-white p-6 rounded-3xl shadow-sm">
              <div className="w-12 h-12 bg-black rounded-full mb-4 flex items-center justify-center">
                <div className="w-6 h-6 bg-white rounded-full"></div>
              </div>
              <h4 className="font-bold text-black mb-2 text-lg">capture</h4>
              <p className="text-sm text-gray-600">photos & notes</p>
            </Card>
            
            <Card className="bg-white p-6 rounded-3xl shadow-sm">
              <div className="w-12 h-12 bg-black rounded-md mb-4 flex items-center justify-center">
                <div className="w-6 h-6 bg-white rounded-sm"></div>
              </div>
              <h4 className="font-bold text-black mb-2 text-lg">organize</h4>
              <p className="text-sm text-gray-600">timeline & collections</p>
            </Card>
            
            <Card className="bg-white p-6 rounded-3xl shadow-sm">
              <div className="w-12 h-12 bg-black rounded-full mb-4 flex items-center justify-center">
                <div className="w-4 h-4 border-3 border-white rounded-full"></div>
              </div>
              <h4 className="font-bold text-black mb-2 text-lg">reflect</h4>
              <p className="text-sm text-gray-600">guided prompts</p>
            </Card>
            
            <Card className="bg-white p-6 rounded-3xl shadow-sm">
              <div className="w-12 h-12 bg-black rounded-md mb-4 flex items-center justify-center">
                <div className="w-6 h-2 bg-white rounded-sm"></div>
              </div>
              <h4 className="font-bold text-black mb-2 text-lg">search</h4>
              <p className="text-sm text-gray-600">find any memory</p>
            </Card>
          </div>
        </div>

        {/* Bottom Navigation Tabs */}
        <div className="flex justify-center mt-16 space-x-12">
          <div className="text-center">
            <div className="text-xl font-bold text-black">today</div>
            <div className="w-10 h-1 bg-black mx-auto mt-2 rounded-full"></div>
          </div>
          <div className="text-center">
            <div className="text-xl text-gray-400">memories</div>
          </div>
          <div className="text-center">
            <div className="text-xl text-gray-400">you</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
