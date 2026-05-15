import React, { useState, useEffect } from 'react';
import { X, Camera as CameraIcon, Mic, Activity, CheckCircle2 } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';

export const Upload: React.FC = () => {
  const { setView, pet } = useAppContext();
  const [step, setStep] = useState<'camera' | 'recording' | 'analyzing'>('camera');
  const [countdown, setCountdown] = useState(3);
  const [analysisStep, setAnalysisStep] = useState(0);

  const analysisMessages = [
    { icon: CameraIcon, text: "Reading body language..." },
    { icon: Mic, text: "Listening to vocalizations..." },
    { icon: Activity, text: "Comparing to baseline..." },
    { icon: CheckCircle2, text: "Generating insights..." }
  ];

  useEffect(() => {
    let timer: number | undefined;
    if (step === 'recording') {
      if (countdown > 0) {
        timer = window.setTimeout(() => setCountdown(prev => prev - 1), 1000);
      } else {
        setStep('analyzing');
      }
    }
    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [step, countdown]);

  useEffect(() => {
    let timer: number | undefined;
    if (step === 'analyzing') {
      if (analysisStep < analysisMessages.length) {
        timer = window.setTimeout(() => setAnalysisStep(prev => prev + 1), 1200);
      } else {
        timer = window.setTimeout(() => setView('results'), 500);
      }
    }
    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [step, analysisStep, setView, analysisMessages.length]);

  if (step === 'analyzing') {
    return (
      <div className="h-screen bg-petco-blue flex flex-col items-center justify-center p-6 text-white">
        <div className="w-32 h-32 rounded-full border-4 border-white/20 border-t-white animate-spin mb-8"></div>
        <h2 className="text-2xl font-bold mb-8">Analyzing {pet.name}...</h2>
        
        <div className="w-full max-w-xs space-y-4">
          {analysisMessages.map((msg, idx) => {
            const Icon = msg.icon;
            const isActive = idx === analysisStep;
            const isDone = idx < analysisStep;
            
            return (
              <div 
                key={idx} 
                className={`flex items-center gap-4 transition-all duration-500 ${
                  isActive ? 'opacity-100 translate-x-0' : 
                  isDone ? 'opacity-50 translate-x-0' : 'opacity-0 translate-x-4'
                }`}
              >
                <div className={`p-2 rounded-full ${isDone ? 'bg-green-400 text-petco-blue' : isActive ? 'bg-white/20 animate-pulse' : 'bg-white/10'}`}>
                  <Icon size={20} />
                </div>
                <span className={`font-medium ${isActive ? 'text-white' : 'text-white/70'}`}>
                  {msg.text}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-40">
        <img src={pet.photoUrl} alt="Camera view" className="w-full h-full object-cover blur-sm scale-110" />
      </div>
      
      <div className="absolute inset-0 flex flex-col justify-between p-6 z-10">
        <div className="flex justify-between items-center pt-8">
          <button onClick={() => setView('home')} className="bg-black/50 text-white p-2 rounded-full backdrop-blur-md">
            <X size={24} />
          </button>
          <div className="bg-black/50 text-white px-4 py-1.5 rounded-full text-sm font-medium backdrop-blur-md flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
            {step === 'recording' ? `00:0${3 - countdown}` : 'Ready'}
          </div>
        </div>

        <div className="text-center mb-12">
          {step === 'camera' ? (
            <div className="bg-black/60 backdrop-blur-md text-white p-4 rounded-2xl inline-block mb-8 animate-float">
              <p className="text-sm font-medium">Capture {pet.name} in their natural state</p>
              <p className="text-xs text-white/70 mt-1">Moving, resting, or vocalizing</p>
            </div>
          ) : (
            <div className="text-7xl font-bold text-white drop-shadow-lg animate-pulse">
              {countdown}
            </div>
          )}

          <div className="flex justify-center mt-8">
            {step === 'camera' && (
              <button 
                onClick={() => setStep('recording')}
                className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center"
              >
                <div className="w-16 h-16 rounded-full bg-petco-red"></div>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
