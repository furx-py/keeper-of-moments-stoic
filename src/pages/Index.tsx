
import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from '@/hooks/useAuth';
import { ThemeProvider } from '@/hooks/useTheme';
import WelcomeScreen from '@/components/WelcomeScreen';
import OnboardingFlow from '@/components/OnboardingFlow';
import MainApp from '@/components/MainApp';
import AuthScreen from '@/components/AuthScreen';

const AppContent = () => {
  const [currentScreen, setCurrentScreen] = useState<'welcome' | 'onboarding' | 'app'>('welcome');
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const { user, loading } = useAuth();

  useEffect(() => {
    // Check if user has completed onboarding
    const onboardingComplete = localStorage.getItem('onboarding-complete');
    if (onboardingComplete === 'true') {
      setHasCompletedOnboarding(true);
      setCurrentScreen('app');
    }
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-black rounded-full animate-pulse mx-auto mb-4"></div>
          <h1 className="text-2xl font-bold text-black mb-2">memory keeper.</h1>
          <p className="text-gray-600">Loading your memories...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  // If user is logged in and has completed onboarding, go straight to app
  if (hasCompletedOnboarding) {
    return <MainApp />;
  }

  const handleStartJourney = () => {
    setCurrentScreen('onboarding');
  };

  const handleOnboardingComplete = () => {
    localStorage.setItem('onboarding-complete', 'true');
    setHasCompletedOnboarding(true);
    setCurrentScreen('app');
  };

  const handleBackToWelcome = () => {
    setCurrentScreen('welcome');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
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

const Index = () => {
  return (
    <ThemeProvider defaultTheme="system" storageKey="memory-keeper-theme">
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
};

export default Index;
