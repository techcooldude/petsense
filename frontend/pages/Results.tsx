import React, { useEffect } from 'react';
import { ArrowLeft, Eye, Mic, AlertTriangle, ShoppingCart, Calendar, Share } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { WellnessGauge, VoiceWaveform } from '../components/Shared';
import { getDemoMode, getCurrentPet } from '../lib/storage';
import { SCENARIOS } from '../lib/demo-scenarios';

export const Results: React.FC = () => {
  const { setView } = useAppContext();
  const pet = getCurrentPet();
  const demoMode = getDemoMode();
  const scenario = SCENARIOS[demoMode] || SCENARIOS['happy'];

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const getMoodColorClass = (color: string) => {
    switch(color) {
      case 'green': return 'bg-green-100 text-green-800 border-green-200';
      case 'yellow': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'red': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const moodColor = scenario.wellnessScore >= 80 ? 'green' : scenario.wellnessScore >= 60 ? 'yellow' : 'red';

  return (
    <div className="bg-gray-50 min-h-screen pb-24 animate-fade-in-up">
      <div className="bg-white px-6 pt-12 pb-4 sticky top-0 z-40 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => setView('dashboard')} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full"><ArrowLeft size={24} /></button>
          <h1 className="text-xl font-bold text-gray-900">Analysis Complete</h1>
        </div>
        <button className="text-petco-blue"><Share size={20} /></button>
      </div>

      <div className="p-6 space-y-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 text-center">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Overall Wellness</h2>
          <WellnessGauge score={scenario.wellnessScore} />
          <div className={`mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border font-medium text-sm ${getMoodColorClass(moodColor)}`}>
            <span className="text-lg">{scenario.mood.emoji}</span>
            {scenario.mood.label}
          </div>
        </div>

        {scenario.wowCallout && (
          <div className="relative animate-fade-in-up">
            <div className="absolute inset-0 bg-petco-red rounded-2xl animate-pulse-red opacity-40"></div>
            <div className="bg-petco-blue text-white rounded-2xl p-5 shadow-lg relative overflow-hidden border border-blue-400/30">
              <div className="absolute -right-4 -top-4 opacity-10"><AlertTriangle size={100} /></div>
              <div className="relative z-10 flex gap-4">
                <div className="mt-1">
                  <div className="bg-petco-red p-2 rounded-full shadow-[0_0_15px_rgba(228,0,43,0.8)]"><Mic size={20} className="text-white" /></div>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 flex items-center gap-2">💡 AI Insight</h3>
                  <p className="text-sm text-white/90 leading-relaxed">{scenario.wowCallout}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-50">
              <div className="bg-blue-50 p-2 rounded-lg text-petco-blue"><Eye size={20} /></div>
              <h3 className="font-bold text-gray-800">Visual Analysis</h3>
            </div>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3"><span className="text-gray-400 w-20 shrink-0">Posture</span><span className="font-medium text-gray-800">{scenario.visualAnalysis.posture}</span></li>
              <li className="flex gap-3"><span className="text-gray-400 w-20 shrink-0">Movement</span><span className="font-medium text-gray-800">{scenario.visualAnalysis.movement}</span></li>
              <li className="flex gap-3"><span className="text-gray-400 w-20 shrink-0">Activity</span><span className="font-medium text-gray-800">{scenario.visualAnalysis.energyLevel}</span></li>
            </ul>
          </div>

          <div className={`bg-white rounded-2xl p-5 shadow-sm border transition-all duration-500 ${scenario.scenarioId === 'hidden_pain' ? 'border-petco-red/50 shadow-[0_0_20px_rgba(228,0,43,0.15)]' : 'border-gray-100'}`}>
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-50">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${scenario.scenarioId === 'hidden_pain' ? 'bg-petco-red text-white' : 'bg-red-50 text-petco-red'}`}><Mic size={20} /></div>
                <h3 className="font-bold text-gray-800">Voice Analysis</h3>
              </div>
            </div>
            <div className="mb-5"><VoiceWaveform stressDetected={scenario.scenarioId === 'hidden_pain'} /></div>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3"><span className="text-gray-400 w-20 shrink-0">Vocals</span><span className="font-medium text-gray-800">{scenario.voiceAnalysis.sounds[0]}</span></li>
              <li className="flex gap-3"><span className="text-gray-400 w-20 shrink-0">Breathing</span><span className="font-medium text-gray-800">{scenario.voiceAnalysis.breathingRate} bpm ({scenario.voiceAnalysis.breathingStatus})</span></li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-2">What this means</h3>
          <p className="text-gray-600 text-sm leading-relaxed">{scenario.insight}</p>
        </div>

        <div>
          <h3 className="font-bold text-gray-800 mb-4 px-1">Recommended for {pet?.name}</h3>
          <div className="space-y-3">
            {scenario.recommendations.map((rec, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex gap-4 items-center">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800 text-sm leading-tight mb-1">{rec.name}</h4>
                  <p className="text-xs text-gray-500 mb-2">{rec.reason}</p>
                  {rec.price > 0 && <div className="text-petco-red font-bold text-sm mb-2">${rec.price.toFixed(2)}</div>}
                  <button className={`w-full py-2 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-2 ${rec.type === 'service' ? 'bg-petco-blue text-white' : 'bg-petco-red text-white'}`}>
                    {rec.type === 'service' ? <Calendar size={14} /> : <ShoppingCart size={14} />}
                    {rec.type === 'service' ? 'Book Now' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
