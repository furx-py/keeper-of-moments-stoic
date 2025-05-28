
import { useState } from 'react';
import WelcomeScreen from '@/components/WelcomeScreen';
import OnboardingFlow from '@/components/OnboardingFlow';
import MainApp from '@/components/MainApp';

const Index = () => {
  const [currentScreen, setCurrentScreen] = useState<'welcome' | 'onboarding' | 'app'>('welcome');

  const handleStartJourney = () => {
    setCurrentScreen('onboarding');
  };

  const handleOnboardingComplete = () => {
    setCurrentScreen('app');
  };

  const handleBackToWelcome = () => {
    setCurrentScreen('welcome');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentScreen === 'welcome' && (
        <WelcomeScreen onStartJourney={handleStartJourney} />
      )}
      {currentScreen === 'onboarding' && (
        <OnboardingFlow 
          onComplete={handleOnboardingComplete}
          onBack={handleBackToWelcome}
        />
      )}
      {currentScreen === 'app' && (
        <MainApp />
      )}
    </div>
  );
};

export default Index;
