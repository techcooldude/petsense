import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAppContext } from '../hooks/useAppContext';

export const History: React.FC = () => {
  const { history, pet } = useAppContext();

  // Prepare data for chart (reverse to show chronological left-to-right)
  const chartData = [...history].reverse().map(entry => ({
    name: entry.date.replace(' ago', '').replace('Today', 'Now'),
    score: entry.score
  }));

  return (
    <div className="p-6 pb-24 animate-fade-in">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">{pet.name}'s Wellness Trend</h1>

      {/* Chart Section */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-8">
        <h2 className="text-sm font-semibold text-gray-500 mb-4">Last 30 Days</h2>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9ca3af' }} dy={10} />
              <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9ca3af' }} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ color: '#E4002B', fontWeight: 'bold' }}
              />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#E4002B" 
                strokeWidth={3}
                dot={{ r: 4, fill: '#E4002B', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 6, fill: '#003087' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Timeline List */}
      <h2 className="text-lg font-bold text-gray-900 mb-4">Past Check-Ins</h2>
      <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
        {history.map((entry, idx) => (
          <div key={entry.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            {/* Timeline Dot */}
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-gray-100 text-gray-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <span className="text-xs font-bold">{entry.score}</span>
            </div>
            
            {/* Card */}
            <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-2xl shadow-sm border border-gray-100 ml-4 md:ml-0">
              <div className="flex justify-between items-start mb-1">
                <span className="text-xs font-bold text-petco-blue uppercase tracking-wider">{entry.date}</span>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  entry.score >= 80 ? 'bg-green-100 text-green-700' : 
                  entry.score >= 60 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                }`}>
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
