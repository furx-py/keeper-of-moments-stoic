
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ChevronLeft, X, Camera, FileText, Mic, Calendar } from 'lucide-react';

interface OnboardingFlowProps {
  onComplete: () => void;
  onBack: () => void;
}

const OnboardingFlow = ({ onComplete, onBack }: OnboardingFlowProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [userData, setUserData] = useState({
    name: '',
    startYear: '',
    memoryGoal: ''
  });

  const steps = [
    {
      title: "What's your name?",
      content: (
        <Input
          placeholder="Enter your name..."
          value={userData.name}
          onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))}
          className="text-lg p-4 border-0 bg-gray-100 rounded-2xl"
        />
      )
    },
    {
      title: "When did your story begin?",
      content: (
        <Input
          placeholder="Birth year (e.g., 1990)"
          value={userData.startYear}
          onChange={(e) => setUserData(prev => ({ ...prev, startYear: e.target.value }))}
          className="text-lg p-4 border-0 bg-gray-100 rounded-2xl"
        />
      )
    },
    {
      title: "What memories matter most to you?",
      content: (
        <Textarea
          placeholder="Family moments, travel adventures, achievements..."
          value={userData.memoryGoal}
          onChange={(e) => setUserData(prev => ({ ...prev, memoryGoal: e.target.value }))}
          className="text-lg p-4 border-0 bg-gray-100 rounded-2xl min-h-32 resize-none"
        />
      )
    },
    {
      title: "Features you can use",
      content: (
        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-white p-6 rounded-2xl text-center">
            <Camera className="w-8 h-8 bg-black text-white rounded-full p-2 mx-auto mb-3" />
            <h4 className="font-semibold text-black mb-2">Photos</h4>
            <p className="text-sm text-gray-600">Capture visual memories</p>
          </Card>
          <Card className="bg-white p-6 rounded-2xl text-center">
            <FileText className="w-8 h-8 bg-black text-white rounded-full p-2 mx-auto mb-3" />
            <h4 className="font-semibold text-black mb-2">Notes</h4>
            <p className="text-sm text-gray-600">Write your thoughts</p>
          </Card>
          <Card className="bg-white p-6 rounded-2xl text-center">
            <Mic className="w-8 h-8 bg-black text-white rounded-full p-2 mx-auto mb-3" />
            <h4 className="font-semibold text-black mb-2">Voice</h4>
            <p className="text-sm text-gray-600">Record audio memories</p>
          </Card>
          <Card className="bg-white p-6 rounded-2xl text-center">
            <Calendar className="w-8 h-8 bg-black text-white rounded-full p-2 mx-auto mb-3" />
            <h4 className="font-semibold text-black mb-2">Events</h4>
            <p className="text-sm text-gray-600">Track special moments</p>
          </Card>
        </div>
      )
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      onBack();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Progress Bar */}
      <div className="max-w-md mx-auto mb-8">
        <div className="flex space-x-1 mb-4">
          {Array.from({ length: steps.length }).map((_, index) => (
            <div
              key={index}
              className={`h-1 flex-1 rounded ${
                index <= currentStep ? 'bg-black' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <button onClick={handlePrevious} className="p-2">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button onClick={onBack} className="p-2">
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto flex flex-col justify-center min-h-[60vh]">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-black mb-8">
            {steps[currentStep].title}
          </h2>
          {steps[currentStep].content}
        </div>

        <Button
          onClick={handleNext}
          disabled={
            (currentStep === 0 && !userData.name) ||
            (currentStep === 1 && !userData.startYear) ||
            (currentStep === 2 && !userData.memoryGoal)
          }
          className="bg-black text-white rounded-full py-4 text-lg font-medium hover:bg-gray-800 transition-colors disabled:bg-gray-400"
        >
          {currentStep < steps.length - 1 ? 'Continue' : 'Start capturing memories'}
        </Button>
      </div>
    </div>
  );
};

export default OnboardingFlow;
