import React from 'react';
import { Camera, ChevronRight, Activity } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { useAppContext } from '../hooks/useAppContext';
import { getCurrentPet, getHistory } from '../lib/storage';

export const Dashboard: React.FC = () => {
  const { setView } = useAppContext();
  const pet = getCurrentPet();
  const history = getHistory();
  const latestScore = history[0]?.score || 0;

  if (!pet) return null;

  const chartData = [...history].slice(0, 14).reverse().map((h, i) => ({ name: i, score: h.score }));

  return (
    <div className="p-6 pb-24 animate-fade-in-up">
      <div className="flex justify-center mb-10 relative mt-4">
        <div className="absolute inset-0 bg-petco-red/20 rounded-full blur-2xl animate-pulse"></div>
        <button 
          onClick={() => setView('analyze')}
          className="relative bg-petco-red text-white w-48 h-48 rounded-full flex flex-col items-center justify-center shadow-xl hover:scale-105 transition-transform duration-300 active:scale-95"
        >
          <Camera size={48} strokeWidth={1.5} className="mb-3" />
          <span className="font-bold text-lg text-center leading-tight">Start New<br/>Check-In</span>
        </button>
      </div>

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
        
        {history.length > 0 ? (
          <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl">
            <div className={`w-16 h-16 rounded-full bg-white border-4 flex items-center justify-center shadow-sm ${latestScore >= 80 ? 'border-green-400' : latestScore >= 60 ? 'border-yellow-400' : 'border-petco-red'}`}>
              <span className="font-bold text-xl text-gray-800">{latestScore}</span>
            </div>
            <div>
              <div className="font-semibold text-gray-800">{history[0].mood}</div>
              <div className="text-xs text-gray-500 mt-1">{history[0].finding}</div>
              <div className="text-[10px] text-gray-400 mt-2 uppercase tracking-wider">{history[0].date}</div>
            </div>
          </div>
        ) : (
          <div className="text-center py-4 text-sm text-gray-500">No check-ins yet. Start one above!</div>
        )}
      </div>

      {history.length > 1 && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-sm font-semibold text-gray-500 mb-4">30-Day Trend</h2>
          <div className="h-24 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <Line type="monotone" dataKey="score" stroke="#E4002B" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};
