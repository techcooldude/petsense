import React from 'react';
import { ShoppingBag, User, Settings, Clock } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { getHistory, getCurrentPet, getDemoMode, setDemoMode, resetAllData } from '../lib/storage';
import { SCENARIOS } from '../lib/demo-scenarios';

export const History: React.FC = () => {
  const history = getHistory();
  return (
    <div className="p-6 pb-24 animate-fade-in-up">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Past Check-Ins</h1>
      <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gray-200">
        {history.map((entry) => (
          <div key={entry.id} className="relative flex items-center justify-between">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-gray-100 text-gray-500 shadow shrink-0 z-10">
              <span className="text-xs font-bold">{entry.score}</span>
            </div>
            <div className="w-[calc(100%-3rem)] bg-white p-4 rounded-2xl shadow-sm border border-gray-100 ml-4">
              <div className="flex justify-between items-start mb-1">
                <span className="text-xs font-bold text-petco-blue uppercase tracking-wider">{entry.date}</span>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${entry.score >= 80 ? 'bg-green-100 text-green-700' : entry.score >= 60 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                  {entry.mood}
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-2">{entry.finding}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const Shop: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-[70vh] p-6 text-center animate-fade-in-up">
    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6 text-gray-400"><ShoppingBag size={48} /></div>
    <h1 className="text-2xl font-bold text-gray-900 mb-2">Curated Shop</h1>
    <p className="text-gray-500 mb-8 max-w-xs">AI-curated products based on your pet's specific wellness history.</p>
  </div>
);

export const Profile: React.FC = () => {
  const pet = getCurrentPet();
  if (!pet) return null;
  return (
    <div className="p-6 pb-24 animate-fade-in-up">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Your Pets</h1>
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 relative overflow-hidden">
        <div className="flex items-center gap-5 mb-6 relative z-10">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-md shrink-0">
            <img src={pet.photoUrl} alt={pet.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-gray-900 leading-tight">{pet.name}</h2>
            <p className="text-gray-500 font-medium">{pet.breed}</p>
            <div className="flex gap-2 mt-2">
              <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-1 rounded-md">{pet.age} {pet.ageUnit}</span>
              <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-1 rounded-md">{pet.weight} {pet.weightUnit}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Admin: React.FC = () => {
  const { setView } = useAppContext();
  const currentMode = getDemoMode();

  return (
    <div className="p-6 pb-24 animate-fade-in-up">
      <h1 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2"><Settings /> Hackathon Admin</h1>
      
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
        <h2 className="font-bold text-gray-800 mb-4">Select Demo Scenario</h2>
        <div className="space-y-3">
          {Object.values(SCENARIOS).map(s => (
            <button
              key={s.scenarioId}
              onClick={() => { setDemoMode(s.scenarioId); setView('dashboard'); }}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all ${currentMode === s.scenarioId ? 'border-petco-blue bg-blue-50' : 'border-gray-100'}`}
            >
              <div className="font-semibold text-gray-800">{s.mood.emoji} {s.scenarioId.replace('_', ' ').toUpperCase()}</div>
              <div className="text-xs text-gray-500 mt-1">Score: {s.wellnessScore}</div>
            </button>
          ))}
        </div>
      </div>

      <button 
        onClick={() => { resetAllData(); setView('landing'); }}
        className="w-full py-4 rounded-xl bg-red-100 text-red-700 font-bold hover:bg-red-200 transition-colors"
      >
        Reset All Data (Clear LocalStorage)
      </button>
    </div>
  );
};
