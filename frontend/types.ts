export type ViewState = 'landing' | 'onboarding' | 'dashboard' | 'analyze' | 'results' | 'history' | 'shop' | 'profile' | 'admin';

export interface Pet {
  id: string;
  name: string;
  species: string;
  gender: string;
  spayedNeutered: string;
  breed: string;
  size: string;
  age: number;
  ageUnit: string;
  weight: number;
  weightUnit: string;
  healthIssues: string[];
  activityLevel: string;
  diet: string;
  photoUrl: string;
}

export interface Recommendation {
  type: 'product' | 'service' | 'action';
  name: string;
  price: number;
  reason: string;
  urgency?: 'high' | 'normal';
}

export interface Scenario {
  scenarioId: string;
  wellnessScore: number;
  mood: { label: string; emoji: string };
  visualAnalysis: {
    posture: string;
    movement: string;
    behaviors: string[];
    energyLevel: string;
  };
  voiceAnalysis: {
    sounds: string[];
    breathingRate: number;
    breathingStatus: string;
    vocalMood: string;
  };
  insight: string;
  recommendations: Recommendation[];
  vetFlag: boolean;
  vetReason?: string;
  wowCallout?: string;
}

export interface HistoryEntry {
  id: string;
  date: string;
  scenarioId: string;
  score: number;
  mood: string;
  finding: string;
}

export interface AppContextType {
  view: ViewState;
  setView: (view: ViewState) => void;
  activeResultId: string | null;
  setActiveResultId: (id: string | null) => void;
}
