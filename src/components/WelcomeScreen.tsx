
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
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-black mb-2">memory keeper.</h1>
        </div>

        {/* Main Card */}
        <Card className="bg-gray-200 p-8 rounded-3xl mb-8 relative overflow-hidden">
          {/* Bookmark icon */}
          <div className="absolute top-0 right-8 w-6 h-12 bg-black" 
               style={{ clipPath: 'polygon(0 0, 100% 0, 100% 80%, 50% 60%, 0 80%)' }}>
          </div>
          
          <div className="text-center">
            <h2 className="text-3xl font-bold text-black mb-6">Capture Life</h2>
            <p className="text-lg text-black/80 mb-8 leading-relaxed">
              Your digital scrapbook for memories, moments, and milestones. 
              Organize your life's journey with photos, notes, and reflections.
            </p>
            
            <Button 
              onClick={onStartJourney}
              className="bg-black text-white rounded-full px-8 py-3 text-lg font-medium hover:bg-gray-800 transition-colors"
            >
              start your memory journey
            </Button>
          </div>
        </Card>

        {/* Features Section */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-black">features.</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-white p-6 rounded-2xl">
              <div className="w-8 h-8 bg-black rounded-full mb-4 flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-full"></div>
              </div>
              <h4 className="font-semibold text-black mb-2">capture</h4>
              <p className="text-sm text-gray-600">photos & notes</p>
            </Card>
            
            <Card className="bg-white p-6 rounded-2xl">
              <div className="w-8 h-8 bg-black rounded mb-4 flex items-center justify-center">
                <div className="w-4 h-4 bg-white"></div>
              </div>
              <h4 className="font-semibold text-black mb-2">organize</h4>
              <p className="text-sm text-gray-600">timeline & collections</p>
            </Card>
            
            <Card className="bg-white p-6 rounded-2xl">
              <div className="w-8 h-8 bg-black rounded-full mb-4 flex items-center justify-center">
                <div className="w-3 h-3 border-2 border-white"></div>
              </div>
              <h4 className="font-semibold text-black mb-2">reflect</h4>
              <p className="text-sm text-gray-600">guided prompts</p>
            </Card>
            
            <Card className="bg-white p-6 rounded-2xl">
              <div className="w-8 h-8 bg-black rounded mb-4 flex items-center justify-center">
                <div className="w-4 h-1 bg-white"></div>
              </div>
              <h4 className="font-semibold text-black mb-2">search</h4>
              <p className="text-sm text-gray-600">find any memory</p>
            </Card>
          </div>
        </div>

        {/* Bottom Navigation Tabs */}
        <div className="flex justify-center mt-12 space-x-8">
          <div className="text-center">
            <div className="text-lg font-bold text-black">today</div>
            <div className="w-8 h-1 bg-black mx-auto mt-1"></div>
          </div>
          <div className="text-center">
            <div className="text-lg text-gray-400">memories</div>
          </div>
          <div className="text-center">
            <div className="text-lg text-gray-400">you</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
