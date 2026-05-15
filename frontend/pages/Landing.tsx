import React from 'react';
import { Camera, Activity, Heart, ArrowRight } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { PetcoLogo, Footer } from '../components/Shared';
import { getPets } from '../lib/storage';

export const Landing: React.FC = () => {
  const { setView } = useAppContext();

  const handleStart = () => {
    const pets = getPets();
    if (pets.length > 0) {
      setView('dashboard');
    } else {
      setView('onboarding');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col animate-fade-in-up">
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <PetcoLogo className="h-12 mb-2" />
        <div className="text-petco-blue font-bold text-xl tracking-wide flex items-center gap-2 mb-8">
          PetSense <span className="text-xs bg-petco-blue text-white px-2 py-1 rounded-full">AI</span>
        </div>
        
        <h1 className="text-4xl font-black text-gray-900 mb-4 leading-tight tracking-tight">
          Your pet is talking.<br/>
          <span className="text-petco-red">We translate.</span>
        </h1>
        
        <p className="text-gray-500 mb-10 max-w-xs mx-auto">
          Upload a short video of your pet. Our AI analyzes their body language and vocalizations to tell you exactly how they feel.
        </p>

        <button 
          onClick={handleStart}
          className="w-full max-w-xs bg-petco-red text-white font-bold text-lg py-4 rounded-2xl shadow-lg hover:bg-red-700 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 mb-12"
        >
          Get Started <ArrowRight size={20} />
        </button>

        <div className="grid grid-cols-1 gap-4 w-full max-w-xs text-left">
          <div className="bg-gray-50 p-4 rounded-2xl flex items-start gap-4">
            <div className="bg-white p-2 rounded-xl text-petco-blue shadow-sm"><Camera size={20} /></div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm">Visual AI</h3>
              <p className="text-xs text-gray-500 mt-1">Tracks posture, gait, and micro-expressions.</p>
            </div>
          </div>
          <div className="bg-gray-50 p-4 rounded-2xl flex items-start gap-4">
            <div className="bg-white p-2 rounded-xl text-petco-red shadow-sm"><Activity size={20} /></div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm">Voice AI</h3>
              <p className="text-xs text-gray-500 mt-1">Detects sub-audible stress and pain signals.</p>
            </div>
          </div>
          <div className="bg-gray-50 p-4 rounded-2xl flex items-start gap-4">
            <div className="bg-white p-2 rounded-xl text-green-600 shadow-sm"><Heart size={20} /></div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm">Personalized Care</h3>
              <p className="text-xs text-gray-500 mt-1">Curated Petco products and Vetco services.</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};
