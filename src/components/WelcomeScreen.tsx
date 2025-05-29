
import { Button } from '@/components/ui/button';

interface WelcomeScreenProps {
  onStartJourney: () => void;
}

const WelcomeScreen = ({ onStartJourney }: WelcomeScreenProps) => {
  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-bold text-black mb-2">memory keeper.</h1>
        </div>

        {/* Main Content */}
        <div className="text-center mb-16">
          <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-8 flex items-center justify-center">
            <div className="w-16 h-16 bg-black rounded-full"></div>
          </div>
          
          <h2 className="text-3xl font-bold text-black mb-6">Capture Life</h2>
          <p className="text-lg text-gray-600 mb-12 leading-relaxed px-4">
            Your digital scrapbook for memories, moments, and milestones. 
            Organize your life's journey with photos, notes, and reflections.
          </p>
          
          <Button 
            onClick={onStartJourney}
            className="bg-black text-white rounded-full px-12 py-4 text-lg font-medium hover:bg-gray-800 transition-colors w-full mb-8"
          >
            start your memory journey
          </Button>
          
          <p className="text-sm text-gray-500">
            Already have an account? <span className="text-black font-medium">Sign in</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
