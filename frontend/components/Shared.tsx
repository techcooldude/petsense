import React, { useEffect, useState } from 'react';
import { Home, Clock, ShoppingBag, User, Activity, Settings } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { getCurrentPet } from '../lib/storage';

export const PetcoLogo: React.FC<{ className?: string }> = ({ className = "h-8" }) => (
  <svg viewBox="0 0 100 30" className={`w-auto ${className}`} xmlns="http://www.w3.org/2000/svg">
    <text x="0" y="24" fontFamily="Inter, system-ui, sans-serif" fontWeight="900" fontSize="28" letterSpacing="-1.5" fill="#E4002B">petco</text>
  </svg>
);

export const Header: React.FC = () => {
  const { setView } = useAppContext();
  const pet = getCurrentPet();
  
  return (
    <header className="bg-white pt-12 pb-4 px-6 shadow-sm sticky top-0 z-50 flex justify-between items-center">
      <div className="flex flex-col cursor-pointer" onClick={() => setView('dashboard')}>
        <PetcoLogo />
        <div className="text-petco-blue font-semibold text-sm tracking-wide flex items-center gap-1 mt-1">
          PetSense <span className="text-[10px] bg-petco-blue text-white px-1.5 py-0.5 rounded-full">AI</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button onClick={() => setView('admin')} className="text-gray-400 hover:text-petco-blue transition-colors">
          <Settings size={20} />
        </button>
        {pet && (
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-petco-red/20 cursor-pointer" onClick={() => setView('profile')}>
            <img src={pet.photoUrl} alt={pet.name} className="w-full h-full object-cover" />
          </div>
        )}
      </div>
    </header>
  );
};

export const BottomNav: React.FC = () => {
  const { view, setView } = useAppContext();
  
  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Home' },
    { id: 'analyze', icon: Activity, label: 'Analyze' },
    { id: 'history', icon: Clock, label: 'History' },
    { id: 'shop', icon: ShoppingBag, label: 'Shop' },
    { id: 'profile', icon: User, label: 'Profile' },
  ] as const;

  if (['landing', 'onboarding', 'analyze'].includes(view)) return null;

  return (
    <nav className="fixed bottom-0 w-full max-w-[480px] bg-white border-t border-gray-100 pb-safe pt-2 px-6 flex justify-between items-center z-50 pb-6">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = view === item.id || (view === 'results' && item.id === 'dashboard');
        return (
          <button
            key={item.id}
            onClick={() => setView(item.id as any)}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive ? 'text-petco-red' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export const WellnessGauge: React.FC<{ score: number }> = ({ score }) => {
  const [displayScore, setDisplayScore] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = score / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= score) {
        setDisplayScore(score);
        clearInterval(timer);
      } else {
        setDisplayScore(Math.floor(start));
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [score]);

  const getColor = (s: number) => {
    if (s >= 80) return '#10B981';
    if (s >= 60) return '#F59E0B';
    return '#E4002B';
  };

  const color = getColor(score);
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (displayScore / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center w-48 h-48 mx-auto">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r={radius} fill="transparent" stroke="#F3F4F6" strokeWidth="12" />
        <circle
          cx="70" cy="70" r={radius} fill="transparent" stroke={color} strokeWidth="12"
          strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset}
          className="transition-all duration-75 ease-linear"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-5xl font-bold text-gray-800 tracking-tighter">{displayScore}</span>
        <span className="text-xs font-medium text-gray-500 uppercase tracking-widest mt-1">Score</span>
      </div>
    </div>
  );
};

export const VoiceWaveform: React.FC<{ stressDetected?: boolean }> = ({ stressDetected }) => {
  return (
    <div className="flex items-end justify-between h-16 gap-0.5 w-full">
      {Array.from({ length: 40 }).map((_, i) => {
        const isStressZone = stressDetected && ((i >= 8 && i <= 12) || (i >= 24 && i <= 28));
        return (
          <div
            key={i}
            className={`w-full rounded-t-sm animate-waveform ${isStressZone ? 'bg-petco-red shadow-[0_0_8px_#E4002B]' : 'bg-petco-blue'}`}
            style={{
              animationDelay: `${Math.random() * 0.5}s`,
              animationDuration: `${0.5 + Math.random() * 0.5}s`,
              height: `${20 + Math.random() * 80}%`,
              opacity: isStressZone ? 1 : 0.5 + Math.random() * 0.5
            }}
          />
        );
      })}
    </div>
  );
};

export const Footer: React.FC = () => (
  <div className="text-center py-6 text-xs text-gray-400">
    A hackathon prototype for Petco
  </div>
);
