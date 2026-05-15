import React, { useState, useRef } from 'react';
import { ChevronLeft, Camera, Dog, Cat, Rabbit, Bird, Fish, Info, Sparkles, Plus } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAppContext } from '../hooks/useAppContext';
import { PetcoLogo } from '../components/Shared';
import { savePet, INITIAL_PET } from '../lib/storage';
import { Pet } from '../types';

const DOG_BREEDS = ['Golden Retriever', 'Labrador Retriever', 'French Bulldog', 'Mixed Breed', 'Not Sure'];
const CAT_BREEDS = ['Domestic Shorthair', 'Maine Coon', 'Siamese', 'Mixed Breed', 'Not Sure'];
const HEALTH_ISSUES = ['Allergies', 'Joint issues', 'Anxiety', 'Digestive sensitivity', 'None'];

export const Onboarding: React.FC = () => {
  const { setView } = useAppContext();
  const [step, setStep] = useState(1);
  const [draftPet, setDraftPet] = useState<Partial<Pet>>({
    id: `pet_${Date.now()}`, name: '', species: '', gender: 'Unknown', spayedNeutered: 'Not sure',
    breed: '', age: 0, ageUnit: 'Years', weight: 0, weightUnit: 'lbs',
    healthIssues: [], activityLevel: 'Medium', diet: 'Dry food', photoUrl: ''
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleNext = () => setStep(prev => Math.min(prev + 1, 7));
  const handleBack = () => setStep(prev => Math.max(prev - 1, 1));

  const handleSave = () => {
    savePet(draftPet as Pet);
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, colors: ['#E4002B', '#003087', '#ffffff'] });
    setTimeout(() => setView('dashboard'), 1500);
  };

  const useDemoPet = () => {
    setDraftPet({ ...INITIAL_PET, id: `pet_${Date.now()}` });
    setStep(7);
  };

  const toggleHealthIssue = (issue: string) => {
    const current = draftPet.healthIssues || [];
    if (issue === 'None') {
      setDraftPet({ ...draftPet, healthIssues: ['None'] });
      return;
    }
    let updated = current.includes(issue) ? current.filter(i => i !== issue) : [...current.filter(i => i !== 'None'), issue];
    setDraftPet({ ...draftPet, healthIssues: updated });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setDraftPet({ ...draftPet, photoUrl: URL.createObjectURL(e.target.files[0]) });
    }
  };

  const petName = draftPet.name || 'your pet';

  return (
    <div className="fixed inset-0 bg-gray-50 z-50 flex flex-col overflow-hidden">
      <div className="bg-white pt-12 pb-4 px-6 shadow-sm flex items-center justify-between relative z-10">
        {step > 1 ? (
          <button onClick={handleBack} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full"><ChevronLeft size={24} /></button>
        ) : <div className="w-10" />}
        <PetcoLogo className="h-6" />
        <div className="w-10" />
      </div>

      <div className="h-1.5 bg-gray-200 w-full">
        <div className="h-full bg-petco-red transition-all duration-500 ease-out" style={{ width: `${(step / 7) * 100}%` }} />
      </div>

      <div className="flex-1 overflow-y-auto p-6 pb-32 relative">
        <div key={step} className="animate-fade-in-up max-w-md mx-auto">
          
          {step === 1 && (
            <div className="text-center mt-8">
              <div className="flex justify-center gap-4 mb-8 text-petco-blue">
                <Dog size={64} strokeWidth={1.5} />
                <Cat size={64} strokeWidth={1.5} />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-3">Let's meet your pet 🐾</h1>
              <p className="text-gray-500 mb-10">We'll ask a few quick questions to personalize everything for them.</p>
              <button onClick={handleNext} className="w-full bg-petco-red text-white font-bold text-lg py-4 rounded-2xl shadow-lg hover:bg-red-700 transition-colors mb-6">
                Get Started
              </button>
              <button onClick={useDemoPet} className="text-sm font-medium text-petco-blue bg-blue-50 px-6 py-2 rounded-full flex items-center justify-center gap-2 mx-auto">
                <Sparkles size={16} /> Use demo pet (Bella)
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What kind of pet do you have?</h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { id: 'Dog', icon: Dog }, { id: 'Cat', icon: Cat },
                  { id: 'Small Animal', icon: Rabbit }, { id: 'Bird', icon: Bird },
                  { id: 'Fish', icon: Fish }, { id: 'Reptile', icon: Info }
                ].map(s => (
                  <button
                    key={s.id}
                    onClick={() => { setDraftPet({ ...draftPet, species: s.id }); handleNext(); }}
                    className={`p-6 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${
                      draftPet.species === s.id ? 'border-petco-blue bg-blue-50 text-petco-blue' : 'border-gray-200 bg-white text-gray-600'
                    }`}
                  >
                    <s.icon size={40} strokeWidth={1.5} />
                    <span className="font-semibold">{s.id}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Tell us about your {draftPet.species?.toLowerCase() || 'pet'}</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Pet's Name</label>
                  <input 
                    type="text" value={draftPet.name} onChange={e => setDraftPet({...draftPet, name: e.target.value})}
                    placeholder="e.g. Bella" className="w-full text-xl p-4 rounded-xl border-2 border-gray-200 focus:border-petco-blue outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Gender</label>
                  <div className="flex bg-gray-100 p-1 rounded-xl">
                    {['Male', 'Female', 'Unknown'].map(g => (
                      <button key={g} onClick={() => setDraftPet({...draftPet, gender: g})} className={`flex-1 py-2.5 text-sm font-semibold rounded-lg ${draftPet.gender === g ? 'bg-white text-petco-blue shadow-sm' : 'text-gray-500'}`}>{g}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Spayed or Neutered?</label>
                  <div className="flex gap-3">
                    {['Yes', 'No', 'Not sure'].map(opt => (
                      <button key={opt} onClick={() => setDraftPet({...draftPet, spayedNeutered: opt})} className={`flex-1 py-3 rounded-xl border-2 text-sm font-semibold ${draftPet.spayedNeutered === opt ? 'border-petco-blue bg-blue-50 text-petco-blue' : 'border-gray-200 bg-white text-gray-600'}`}>{opt}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">What breed is {petName}?</h2>
              <p className="text-gray-500 text-sm mb-6">This helps our AI understand their natural behaviors.</p>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Breed</label>
                  <select value={draftPet.breed} onChange={e => setDraftPet({...draftPet, breed: e.target.value})} className="w-full text-lg p-4 rounded-xl border-2 border-gray-200 focus:border-petco-blue outline-none bg-white">
                    <option value="" disabled>Select a breed...</option>
                    {(draftPet.species === 'Cat' ? CAT_BREEDS : DOG_BREEDS).map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Size Estimate</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Small', 'Medium', 'Large', 'Giant'].map(size => (
                      <button key={size} onClick={() => setDraftPet({...draftPet, size})} className={`py-3 rounded-xl border-2 text-sm font-semibold ${draftPet.size === size ? 'border-petco-blue bg-blue-50 text-petco-blue' : 'border-gray-200 bg-white text-gray-600'}`}>{size}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">How old is {petName}?</h2>
              <div className="space-y-8">
                <div className="flex gap-4 items-end">
                  <div className="flex-1">
                    <label className="block text-sm font-bold text-gray-700 mb-2">Age</label>
                    <input type="number" value={draftPet.age || ''} onChange={e => setDraftPet({...draftPet, age: parseInt(e.target.value) || 0})} className="w-full text-2xl p-4 rounded-xl border-2 border-gray-200 focus:border-petco-blue outline-none text-center font-bold" />
                  </div>
                  <div className="flex-1 bg-gray-100 p-1 rounded-xl h-[60px] flex items-center">
                    {['Years', 'Months'].map(u => (
                      <button key={u} onClick={() => setDraftPet({...draftPet, ageUnit: u})} className={`flex-1 py-2.5 text-sm font-semibold rounded-lg ${draftPet.ageUnit === u ? 'bg-white text-petco-blue shadow-sm' : 'text-gray-500'}`}>{u}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Weight (optional)</label>
                  <div className="flex gap-4 items-end">
                    <input type="number" value={draftPet.weight || ''} onChange={e => setDraftPet({...draftPet, weight: parseInt(e.target.value) || 0})} className="flex-1 text-xl p-4 rounded-xl border-2 border-gray-200 focus:border-petco-blue outline-none text-center" />
                    <div className="w-24 bg-gray-100 p-1 rounded-xl h-[60px] flex items-center">
                      <button className="flex-1 py-2.5 text-sm font-semibold rounded-lg bg-white text-petco-blue shadow-sm">lbs</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 6 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Anything we should know about {petName}'s health?</h2>
              <div className="flex flex-wrap gap-2 mb-8 mt-6">
                {HEALTH_ISSUES.map(issue => (
                  <button key={issue} onClick={() => toggleHealthIssue(issue)} className={`px-4 py-2 rounded-full border-2 text-sm font-semibold ${draftPet.healthIssues?.includes(issue) ? 'border-petco-blue bg-petco-blue text-white' : 'border-gray-200 bg-white text-gray-600'}`}>{issue}</button>
                ))}
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Activity Level</label>
                <div className="flex bg-gray-100 p-1 rounded-xl">
                  {['Low', 'Medium', 'High'].map(lvl => (
                    <button key={lvl} onClick={() => setDraftPet({...draftPet, activityLevel: lvl})} className={`flex-1 py-2.5 text-sm font-semibold rounded-lg ${draftPet.activityLevel === lvl ? 'bg-white text-petco-blue shadow-sm' : 'text-gray-500'}`}>{lvl}</button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 7 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Show us your beautiful {petName} 📸</h2>
              <div className="flex justify-center mb-8">
                <div className="relative">
                  <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-gray-100 bg-gray-50 flex items-center justify-center shadow-inner">
                    {draftPet.photoUrl ? <img src={draftPet.photoUrl} alt={petName} className="w-full h-full object-cover" /> : <Camera size={48} className="text-gray-300" />}
                  </div>
                  <button onClick={() => fileInputRef.current?.click()} className="absolute bottom-0 right-0 bg-petco-blue text-white p-3 rounded-full shadow-lg hover:bg-blue-800"><Plus size={20} strokeWidth={3} /></button>
                  <input type="file" ref={fileInputRef} onChange={handlePhotoUpload} accept="image/*" className="hidden" />
                </div>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm mb-6">
                <h3 className="font-bold text-gray-800 border-b border-gray-100 pb-3 mb-3">Profile Summary</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex justify-between"><span className="text-gray-500">Name</span><span className="font-semibold text-gray-900">{draftPet.name}</span></li>
                  <li className="flex justify-between"><span className="text-gray-500">Species</span><span className="font-semibold text-gray-900">{draftPet.species}</span></li>
                  <li className="flex justify-between"><span className="text-gray-500">Breed</span><span className="font-semibold text-gray-900">{draftPet.breed || 'Not specified'}</span></li>
                  <li className="flex justify-between"><span className="text-gray-500">Age</span><span className="font-semibold text-gray-900">{draftPet.age} {draftPet.ageUnit}</span></li>
                </ul>
              </div>
            </div>
          )}

        </div>
      </div>

      {step > 1 && (
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-white border-t border-gray-100 z-20">
          <button 
            onClick={step === 7 ? handleSave : handleNext}
            disabled={step === 3 && !draftPet.name}
            className="w-full bg-petco-red text-white font-bold text-lg py-4 rounded-2xl shadow-lg hover:bg-red-700 transition-colors disabled:opacity-50"
          >
            {step === 7 ? 'Save Profile' : 'Continue'}
          </button>
          {[4, 6].includes(step) && (
            <button onClick={handleNext} className="w-full mt-3 text-sm font-medium text-gray-400 py-2">Skip for now</button>
          )}
        </div>
      )}
    </div>
  );
};
