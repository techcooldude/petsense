import React from 'react';
import { AppProvider } from './AppContext';
import { useAppContext } from './hooks/useAppContext';
import { Header, BottomNav } from './components/Shared';
import { Landing } from './pages/Landing';
import { Onboarding } from './pages/Onboarding';
import { Dashboard } from './pages/Dashboard';
import { Analyze } from './pages/Analyze';
import { Results } from './pages/Results';
import { History, Shop, Profile, Admin } from './pages/SecondaryPages';

const AppContent: React.FC = () => {
  const { view } = useAppContext();

  const renderView = () => {
    switch (view) {
      case 'landing': return <Landing />;
      case 'onboarding': return <Onboarding />;
      case 'dashboard': return <Dashboard />;
      case 'analyze': return <Analyze />;
      case 'results': return <Results />;
      case 'history': return <History />;
      case 'shop': return <Shop />;
      case 'profile': return <Profile />;
      case 'admin': return <Admin />;
      default: return <Landing />;
    }
  };

  const showHeader = !['landing', 'onboarding', 'analyze'].includes(view);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {showHeader && <Header />}
      <main className="flex-1 relative">
        {renderView()}
      </main>
      <BottomNav />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
