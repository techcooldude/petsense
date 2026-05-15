import { Pet, HistoryEntry } from '../types';

const KEYS = {
  PETS: 'petsense_pets',
  CURRENT_PET: 'petsense_current_pet',
  ANALYSES: 'petsense_analyses',
  DEMO_MODE: 'petsense_demo_mode'
};

export const INITIAL_PET: Pet = {
  id: 'pet_1',
  name: 'Bella',
  species: 'Dog',
  gender: 'Female',
  spayedNeutered: 'Yes',
  breed: 'Golden Retriever',
  size: 'Large',
  age: 5,
  ageUnit: 'Years',
  weight: 65,
  weightUnit: 'lbs',
  healthIssues: ['None'],
  activityLevel: 'Medium',
  diet: 'Dry food',
  photoUrl: 'https://picsum.photos/seed/bella/400/400'
};

const generateMockHistory = (): HistoryEntry[] => {
  const history: HistoryEntry[] = [];
  const today = new Date();
  
  const scores = [92, 88, 85, 76, 90, 89, 94, 68, 82, 88, 91, 78, 85, 90];
  
  for (let i = 0; i < 14; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - (i + 1)); // Start from yesterday
    
    const score = scores[i];
    let mood = 'Happy';
    let finding = 'Normal resting state';
    let scenarioId = 'happy';
    
    if (score < 70) {
      mood = 'Concerning';
      finding = 'Slight lethargy detected';
      scenarioId = 'hidden_pain';
    } else if (score < 80) {
      mood = 'Tired';
      finding = 'Lower energy than usual';
      scenarioId = 'stressed_cat';
    }
    
    history.push({
      id: `hist_${i}`,
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      scenarioId,
      score,
      mood,
      finding
    });
  }
  return history;
};

export const seedDataIfNeeded = () => {
  if (!localStorage.getItem(KEYS.PETS)) {
    localStorage.setItem(KEYS.PETS, JSON.stringify([INITIAL_PET]));
    localStorage.setItem(KEYS.CURRENT_PET, INITIAL_PET.id);
    localStorage.setItem(KEYS.ANALYSES, JSON.stringify(generateMockHistory()));
    localStorage.setItem(KEYS.DEMO_MODE, 'hidden_pain');
  }
};

export const getPets = (): Pet[] => JSON.parse(localStorage.getItem(KEYS.PETS) || '[]');
export const savePet = (pet: Pet) => {
  const pets = getPets();
  const existingIndex = pets.findIndex(p => p.id === pet.id);
  if (existingIndex >= 0) {
    pets[existingIndex] = pet;
  } else {
    pets.push(pet);
  }
  localStorage.setItem(KEYS.PETS, JSON.stringify(pets));
  localStorage.setItem(KEYS.CURRENT_PET, pet.id);
};

export const getCurrentPet = (): Pet | null => {
  const pets = getPets();
  const currentId = localStorage.getItem(KEYS.CURRENT_PET);
  return pets.find(p => p.id === currentId) || pets[0] || null;
};

export const getHistory = (): HistoryEntry[] => JSON.parse(localStorage.getItem(KEYS.ANALYSES) || '[]');
export const saveHistoryEntry = (entry: HistoryEntry) => {
  const history = getHistory();
  history.unshift(entry); // Add to beginning
  localStorage.setItem(KEYS.ANALYSES, JSON.stringify(history));
};

export const getDemoMode = (): string => localStorage.getItem(KEYS.DEMO_MODE) || 'hidden_pain';
export const setDemoMode = (mode: string) => localStorage.setItem(KEYS.DEMO_MODE, mode);

export const resetAllData = () => {
  localStorage.clear();
  seedDataIfNeeded();
};
