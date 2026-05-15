import React, { useState, useRef } from 'react';
import { ChevronLeft, Camera, Check, Dog, Cat, Rabbit, Bird, Fish, Info, Sparkles, Plus } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { Pet } from '../types';
import { INITIAL_PET, DOG_BREEDS, CAT_BREEDS, HEALTH_ISSUES_LIST } from '../constants';

export const Profile: React.FC = () => {
  const { pet, setPet, setView } = useAppContext();
  const [isWizardActive, setIsWizardActive] = useState(false);
  const [step, setStep] = useState(1);
  const [draftPet, setDraftPet] = useState<Partial<Pet>>({
    name: '', species: '', gender: 'Unknown', spayedNeutered: 'Not sure',
    breed: '', age: 0, ageUnit: 'Years', weight: 0, weightUnit: 'lbs',
    healthIssues: [], activityLevel: 'Medium', diet: 'Dry food', photoUrl: ''
  });
  const [isSuccess, setIsSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleNext = () => setStep(prev => Math.min(prev + 1, 7));
  const handleBack = () => setStep(prev => Math.max(prev - 1, 1));

  const handleSave = () => {
    setPet({ ...pet, ...draftPet } as Pet);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setIsWizardActive(false);
      setStep(1);
    }, 2500);
  };

  const useDemoPet = () => {
    setDraftPet(INITIAL_PET);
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
      const url = URL.createObjectURL(e.target.files[0]);
      setDraftPet({ ...draftPet, photoUrl: url });
    }
  };

  // --- WIZARD RENDERER ---
  if (isWizardActive) {
    if (isSuccess) {
      return (
        <div className="fixed inset-0 bg-petco-blue z-50 flex flex-col items-center justify-center text-white p-6">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 animate-bounce-gentle shadow-[0_0_40px_rgba(255,255,255,0.3)]">
            <Check size={48} className="text-petco-red" strokeWidth={3} />
          </div>
          <h1 className="text-3xl font-bold mb-2 text-center">Welcome to PetSense,<br/>{draftPet.name}! 🎉</h1>
          <p className="text-white/80 text-center">We can't wait to get to know you.</p>
        </div>
      );
    }

    const petName = draftPet.name || 'your pet';
    const speciesName = draftPet.species ? draftPet.species.toLowerCase() : 'pet';

    return (
      <div className="fixed inset-0 bg-gray-50 z-50 flex flex-col overflow-hidden">
        {/* Wizard Header */}
        <div className="bg-white pt-12 pb-4 px-6 shadow-sm flex items-center justify-between relative z-10">
          {step > 1 ? (
            <button onClick={handleBack} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full">
              <ChevronLeft size={24} />
            </button>
          ) : <div className="w-10" />}
          
          <div className="text-petco-red font-black text-xl tracking-tighter leading-none">petco</div>
          
          {step > 1 ? (
            <button onClick={() => setIsWizardActive(false)} className="text-sm font-medium text-gray-400">Cancel</button>
          ) : <div className="w-10" />}
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 bg-gray-200 w-full">
          <div className="h-full bg-petco-red transition-all duration-500 ease-out" style={{ width: `${(step / 7) * 100}%` }} />
        </div>

        {/* Wizard Content Area */}
        <div className="flex-1 overflow-y-auto p-6 pb-32 relative">
          <div key={step} className="animate-slide-up max-w-md mx-auto">
            
            {/* STEP 1: WELCOME */}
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
                
                <div className="space-y-4">
                  <button onClick={useDemoPet} className="text-sm font-medium text-petco-blue bg-blue-50 px-6 py-2 rounded-full flex items-center justify-center gap-2 mx-auto">
                    <Sparkles size={16} /> Use demo pet (Bella)
                  </button>
                  <button onClick={() => setIsWizardActive(false)} className="text-sm text-gray-400 block mx-auto">
                    I'll do this later
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: SPECIES */}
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
                      onClick={() => { setDraftPet({ ...draftPet, species: s.id as any }); handleNext(); }}
                      className={`p-6 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${
                        draftPet.species === s.id ? 'border-petco-blue bg-blue-50 text-petco-blue' : 'border-gray-200 bg-white text-gray-600 hover:border-petco-blue/30'
                      }`}
                    >
                      <s.icon size={40} strokeWidth={1.5} />
                      <span className="font-semibold">{s.id}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 3: BASIC INFO */}
            {step === 3 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Tell us about your {speciesName}</h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Pet's Name</label>
                    <input 
                      type="text" 
                      value={draftPet.name}
                      onChange={e => setDraftPet({...draftPet, name: e.target.value})}
                      placeholder="e.g. Bella"
                      className="w-full text-xl p-4 rounded-xl border-2 border-gray-200 focus:border-petco-blue focus:ring-0 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Gender</label>
                    <div className="flex bg-gray-100 p-1 rounded-xl">
                      {['Male', 'Female', 'Unknown'].map(g => (
                        <button
                          key={g}
                          onClick={() => setDraftPet({...draftPet, gender: g as any})}
                          className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${
                            draftPet.gender === g ? 'bg-white text-petco-blue shadow-sm' : 'text-gray-500'
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Spayed or Neutered?</label>
                    <div className="flex gap-3">
                      {['Yes', 'No', 'Not sure'].map(opt => (
                        <button
                          key={opt}
                          onClick={() => setDraftPet({...draftPet, spayedNeutered: opt as any})}
                          className={`flex-1 py-3 rounded-xl border-2 text-sm font-semibold transition-all ${
                            draftPet.spayedNeutered === opt ? 'border-petco-blue bg-blue-50 text-petco-blue' : 'border-gray-200 bg-white text-gray-600'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: BREED */}
            {step === 4 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">What breed is {petName}?</h2>
                <p className="text-gray-500 text-sm mb-6">This helps our AI understand their natural behaviors.</p>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Breed</label>
                    <select 
                      value={draftPet.breed}
                      onChange={e => setDraftPet({...draftPet, breed: e.target.value})}
                      className="w-full text-lg p-4 rounded-xl border-2 border-gray-200 focus:border-petco-blue outline-none bg-white appearance-none"
                    >
                      <option value="" disabled>Select a breed...</option>
                      {(draftPet.species === 'Cat' ? CAT_BREEDS : DOG_BREEDS).map(b => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Size Estimate</label>
                    <div className="grid grid-cols-2 gap-3">
                      {['Small', 'Medium', 'Large', 'Giant'].map(size => (
                        <button
                          key={size}
                          onClick={() => setDraftPet({...draftPet, size: size as any})}
                          className={`py-3 rounded-xl border-2 text-sm font-semibold transition-all ${
                            draftPet.size === size ? 'border-petco-blue bg-blue-50 text-petco-blue' : 'border-gray-200 bg-white text-gray-600'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 5: AGE & WEIGHT */}
            {step === 5 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">How old is {petName}?</h2>
                
                <div className="space-y-8">
                  <div className="flex gap-4 items-end">
                    <div className="flex-1">
                      <label className="block text-sm font-bold text-gray-700 mb-2">Age</label>
                      <input 
                        type="number" 
                        value={draftPet.age || ''}
                        onChange={e => setDraftPet({...draftPet, age: parseInt(e.target.value) || 0})}
                        className="w-full text-2xl p-4 rounded-xl border-2 border-gray-200 focus:border-petco-blue outline-none text-center font-bold"
                      />
                    </div>
                    <div className="flex-1 bg-gray-100 p-1 rounded-xl h-[60px] flex items-center">
                      {['Years', 'Months'].map(u => (
                        <button
                          key={u}
                          onClick={() => setDraftPet({...draftPet, ageUnit: u as any})}
                          className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${
                            draftPet.ageUnit === u ? 'bg-white text-petco-blue shadow-sm' : 'text-gray-500'
                          }`}
                        >
                          {u}
                        </button>
                      ))}
                    </div>
                  </div>

                  {draftPet.age > 0 && (
                    <div className="bg-blue-50 text-petco-blue p-4 rounded-xl flex items-start gap-3 text-sm">
                      <Sparkles size={20} className="shrink-0 mt-0.5" />
                      <p>Based on this, {petName} is in their <strong>{draftPet.age >= 7 ? 'Senior' : draftPet.ageUnit === 'Months' ? 'Puppy/Kitten' : 'Adult'}</strong> life stage.</p>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Weight (optional)</label>
                    <div className="flex gap-4 items-end">
                      <input 
                        type="number" 
                        value={draftPet.weight || ''}
                        onChange={e => setDraftPet({...draftPet, weight: parseInt(e.target.value) || 0})}
                        className="flex-1 text-xl p-4 rounded-xl border-2 border-gray-200 focus:border-petco-blue outline-none text-center"
                      />
                      <div className="w-24 bg-gray-100 p-1 rounded-xl h-[60px] flex items-center">
                        <button className="flex-1 py-2.5 text-sm font-semibold rounded-lg bg-white text-petco-blue shadow-sm">lbs</button>
                      </div>
                    </div>
                    <p className="text-xs text-gray-400 mt-2">Don't worry, we'll update this from your grooming visits.</p>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 6: HEALTH */}
            {step === 6 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Anything we should know about {petName}'s health?</h2>
                <p className="text-gray-500 text-sm mb-6">Select all that apply.</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {HEALTH_ISSUES_LIST.map(issue => {
                    const isSelected = draftPet.healthIssues?.includes(issue);
                    return (
                      <button
                        key={issue}
                        onClick={() => toggleHealthIssue(issue)}
                        className={`px-4 py-2 rounded-full border-2 text-sm font-semibold transition-all ${
                          isSelected ? 'border-petco-blue bg-petco-blue text-white' : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                        }`}
                      >
                        {issue}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Activity Level</label>
                    <div className="flex bg-gray-100 p-1 rounded-xl">
                      {['Low', 'Medium', 'High'].map(lvl => (
                        <button
                          key={lvl}
                          onClick={() => setDraftPet({...draftPet, activityLevel: lvl as any})}
                          className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${
                            draftPet.activityLevel === lvl ? 'bg-white text-petco-blue shadow-sm' : 'text-gray-500'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 7: PHOTO & REVIEW */}
            {step === 7 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Show us your beautiful {petName} 📸</h2>
                
                <div className="flex justify-center mb-8">
                  <div className="relative">
                    <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-gray-100 bg-gray-50 flex items-center justify-center shadow-inner">
                      {draftPet.photoUrl ? (
                        <img src={draftPet.photoUrl} alt={petName} className="w-full h-full object-cover" />
                      ) : (
                        <Camera size={48} className="text-gray-300" />
                      )}
                    </div>
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute bottom-0 right-0 bg-petco-blue text-white p-3 rounded-full shadow-lg hover:bg-blue-800 transition-colors"
                    >
                      <Plus size={20} strokeWidth={3} />
                    </button>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handlePhotoUpload} 
                      accept="image/*" 
                      className="hidden" 
                    />
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm mb-6">
                  <h3 className="font-bold text-gray-800 border-b border-gray-100 pb-3 mb-3">Profile Summary</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex justify-between"><span className="text-gray-500">Name</span><span className="font-semibold text-gray-900">{draftPet.name}</span></li>
                    <li className="flex justify-between"><span className="text-gray-500">Species</span><span className="font-semibold text-gray-900">{draftPet.species}</span></li>
                    <li className="flex justify-between"><span className="text-gray-500">Breed</span><span className="font-semibold text-gray-900">{draftPet.breed || 'Not specified'}</span></li>
                    <li className="flex justify-between"><span className="text-gray-500">Age</span><span className="font-semibold text-gray-900">{draftPet.age} {draftPet.ageUnit}</span></li>
                    <li className="flex justify-between"><span className="text-gray-500">Health</span><span className="font-semibold text-gray-900 truncate max-w-[150px] text-right">{draftPet.healthIssues?.join(', ') || 'None'}</span></li>
                  </ul>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Bottom Action Bar */}
        {step > 1 && (
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-white border-t border-gray-100 z-20">
            <button 
              onClick={step === 7 ? handleSave : handleNext}
              disabled={step === 3 && !draftPet.name}
              className="w-full bg-petco-red text-white font-bold text-lg py-4 rounded-2xl shadow-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {step === 7 ? 'Save Profile' : 'Continue'}
            </button>
            {[4, 6].includes(step) && (
              <button onClick={handleNext} className="w-full mt-3 text-sm font-medium text-gray-400 py-2">
                Skip for now
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  // --- SAVED PROFILE SUMMARY RENDERER ---
  return (
    <div className="p-6 pb-24 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Your Pets</h1>
        <button onClick={() => setIsWizardActive(true)} className="text-petco-blue font-bold text-sm flex items-center gap-1 bg-blue-50 px-3 py-1.5 rounded-full">
          <Plus size={16} /> Add Pet
        </button>
      </div>

      {/* Pet Card */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-petco-red/5 rounded-bl-full -z-0"></div>
        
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

        <div className="grid grid-cols-2 gap-3 mb-6 relative z-10">
          <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Gender</div>
            <div className="font-semibold text-gray-800">{pet.gender}</div>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Activity</div>
            <div className="font-semibold text-gray-800">{pet.activityLevel}</div>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 col-span-2">
            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Health Notes</div>
            <div className="font-semibold text-gray-800">{pet.healthIssues?.join(', ') || 'None reported'}</div>
          </div>
        </div>

        <button 
          onClick={() => {
            setDraftPet(pet);
            setStep(3); // Jump to basic info
            setIsWizardActive(true);
          }}
          className="w-full py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-bold text-sm hover:border-petco-blue hover:text-petco-blue transition-colors relative z-10"
        >
          Edit Profile
        </button>
      </div>
    </div>
  );
};
