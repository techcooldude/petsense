import React from 'react';
import { Camera, Video, ChevronRight, Activity, Settings } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { SCENARIOS } from '../constants';

export const Home: React.FC = () => {
  const { setView, pet, history, activeScenarioId, setActiveScenarioId } = useAppContext();
  const latestScore = history[0]?.score || 0;

  return (
    <div className="p-6 pb-24 animate-fade-in">
      {/* Hero Section */}
      <div className="mt-4 mb-10 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight">
          Your pet is talking.<br/>
          <span className="text-petco-blue">We translate.</span>
        </h1>
        <p className="text-gray-500 text-sm px-4">
          Upload a 10-second video. We'll tell you how {pet.name} really feels today.
        </p>
      </div>

      {/* Main Action Button */}
      <div className="flex justify-center mb-12 relative">
        <div className="absolute inset-0 bg-petco-red/20 rounded-full blur-2xl animate-pulse"></div>
        <button 
          onClick={() => setView('upload')}
          className="relative bg-petco-red text-white w-48 h-48 rounded-full flex flex-col items-center justify-center shadow-xl hover:scale-105 transition-transform duration-300 active:scale-95"
        >
          <Camera size={48} strokeWidth={1.5} className="mb-3" />
          <span className="font-bold text-lg">Record Video</span>
          <span className="text-xs opacity-80 mt-1 font-medium">Tap to start</span>
        </button>
      </div>

      {/* Quick Stats Card */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-gray-800 flex items-center gap-2">
            <Activity size={18} className="text-petco-blue" />
            Latest Check-In
          </h2>
          <button onClick={() => setView('history')} className="text-xs text-petco-blue font-semibold flex items-center">
            View All <ChevronRight size={14} />
          </button>
        </div>
        
        <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl">
          <div className="w-16 h-16 rounded-full bg-white border-4 border-green-400 flex items-center justify-center shadow-sm">
            <span className="font-bold text-xl text-gray-800">{latestScore}</span>
          </div>
          <div>
            <div className="font-semibold text-gray-800">{history[0]?.mood}</div>
            <div className="text-xs text-gray-500 mt-1">{history[0]?.finding}</div>
            <div className="text-[10px] text-gray-400 mt-2 uppercase tracking-wider">{history[0]?.date}</div>
          </div>
        </div>
      </div>

      {/* Secondary Action */}
      <button 
        onClick={() => setView('upload')}
        className="w-full bg-white border-2 border-dashed border-gray-200 rounded-2xl p-4 flex items-center justify-center gap-3 text-gray-500 hover:bg-gray-50 hover:border-petco-blue hover:text-petco-blue transition-colors mb-8"
      >
        <Video size={20} />
        <span className="font-medium text-sm">Upload from Gallery</span>
      </button>

      {/* Hackathon Demo Controls - Made highly visible */}
      <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-petco-blue flex items-center gap-2">
            <Settings size={16} />
            Select Demo Scenario
          </h3>
          <span className="text-[10px] bg-petco-blue text-white px-2 py-0.5 rounded-full uppercase font-bold tracking-wider">Hackathon</span>
        </div>
        <p className="text-xs text-gray-500 mb-4">Choose which AI simulation will play when you click "Record Video" above.</p>
        
        <div className="grid grid-cols-2 gap-2">
          {SCENARIOS.map(scenario => (
            <button
              key={scenario.id}
              onClick={() => setActiveScenarioId(scenario.id)}
              className={`text-left p-3 rounded-xl text-xs font-medium transition-all duration-200 ${
                activeScenarioId === scenario.id
                  ? 'bg-petco-blue text-white shadow-md scale-[1.02]'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              <div className="text-lg mb-1">{scenario.moodEmoji}</div>
              <div className="leading-tight">{scenario.title}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
