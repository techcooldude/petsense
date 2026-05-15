import { AnalysisScenario, HistoryEntry, Pet, Product } from './types';

export const INITIAL_PET: Pet = {
  name: 'Bella',
  species: 'Dog',
  gender: 'Female',
  spayedNeutered: 'Yes',
  breed: 'Golden Retriever Mix',
  size: 'Large',
  age: 4,
  ageUnit: 'Years',
  weight: 45,
  weightUnit: 'lbs',
  healthIssues: ['None'],
  activityLevel: 'Medium',
  diet: 'Dry food',
  photoUrl: 'https://picsum.photos/seed/bella/400/400'
};

export const DOG_BREEDS = [
  'Labrador Retriever', 'Golden Retriever', 'German Shepherd', 'French Bulldog', 
  'Bulldog', 'Poodle', 'Beagle', 'Rottweiler', 'Dachshund', 'Yorkshire Terrier', 
  'Boxer', 'Siberian Husky', 'Australian Shepherd', 'Chihuahua', 'Shih Tzu', 
  'Cavalier King Charles', 'Pomeranian', 'Maltese', 'Mixed Breed', 'Not Sure'
];

export const CAT_BREEDS = [
  'Domestic Shorthair', 'Domestic Longhair', 'Maine Coon', 'Persian', 'Siamese', 
  'Ragdoll', 'British Shorthair', 'Bengal', 'Sphynx', 'Russian Blue', 
  'Scottish Fold', 'Mixed Breed', 'Not Sure'
];

export const HEALTH_ISSUES_LIST = [
  'Allergies (food/skin)', 'Joint issues', 'Anxiety', 'Digestive sensitivity', 
  'Vision/hearing issues', 'On medication', 'Recently adopted', 'None'
];

const PRODUCTS: Record<string, Product> = {
  toy: {
    id: 'p1',
    name: 'KONG Classic Dog Toy',
    price: 14.99,
    image: 'https://picsum.photos/seed/kong/200/200',
    type: 'product',
    actionText: 'View on Petco',
    url: 'https://www.petco.com/shop/en/petcostore/product/kong-classic-dog-toy'
  },
  joint: {
    id: 'p2',
    name: 'Cosequin Maximum Strength Joint Supplement',
    price: 34.99,
    image: 'https://picsum.photos/seed/joint/200/200',
    type: 'product',
    actionText: 'View on Petco',
    url: 'https://www.petco.com/shop/en/petcostore/product/nutramax-cosequin-maximum-strength-joint-health-supplement-for-dogs'
  },
  vet: {
    id: 's1',
    name: 'Vetco Video Consult',
    price: 29.00,
    image: 'https://picsum.photos/seed/vet/200/200',
    type: 'service',
    actionText: 'Book on Vetco',
    url: 'https://www.petco.com/shop/en/petcostore/s/veterinary-services'
  },
  calming: {
    id: 'p3',
    name: 'Zesty Paws Calming Bites',
    price: 26.99,
    image: 'https://picsum.photos/seed/calm/200/200',
    type: 'product',
    actionText: 'View on Petco',
    url: 'https://www.petco.com/shop/en/petcostore/product/zesty-paws-stress-and-anxiety-calming-bites-peanut-butter-flavor-dog-chews'
  },
  diffuser: {
    id: 'p4',
    name: 'Adaptil Calming Pheromone Diffuser',
    price: 24.99,
    image: 'https://picsum.photos/seed/diffuser/200/200',
    type: 'product',
    actionText: 'View on Petco',
    url: 'https://www.petco.com/shop/en/petcostore/product/adaptil-calming-pheromone-diffuser-for-dogs'
  }
};

export const SCENARIOS: AnalysisScenario[] = [
  {
    id: 'demo1',
    title: 'Happy Dog',
    score: 92,
    mood: 'Happy and Energetic',
    moodEmoji: '🐶',
    moodColor: 'green',
    visualAnalysis: {
      movement: 'Normal, fluid gait detected',
      posture: 'Relaxed shoulders, loose tail wag',
      activity: 'High energy, playful bouncing'
    },
    voiceAnalysis: {
      vocalizations: 'Excited, high-pitched barks',
      breathing: '22 breaths/min (Normal active range)',
      pattern: 'Rhythmic, positive engagement sounds'
    },
    summary: "Bella is having a great day! 🎉 Her body language is loose and relaxed, and her vocalizations indicate she's ready to play.",
    isHiddenPain: false,
    recommendations: [PRODUCTS.toy]
  },
  {
    id: 'demo2',
    title: 'Hidden Pain (Wow Moment)',
    score: 64,
    mood: 'Concerning — Possible Discomfort',
    moodEmoji: '🥺',
    moodColor: 'yellow',
    visualAnalysis: {
      movement: 'Slight favoring of right hind leg',
      posture: 'Tense lower back',
      activity: 'Reluctant to sit fully'
    },
    voiceAnalysis: {
      vocalizations: 'Soft whimpering during steps',
      breathing: 'Slightly elevated (28 breaths/min)',
      pattern: 'Micro-vocalizations associated with joint pain'
    },
    summary: "Bella's body looks mostly normal, but our audio analysis caught subtle whimpering when she puts weight on her back leg. This often indicates early joint discomfort.",
    isHiddenPain: true,
    recommendations: [PRODUCTS.joint, PRODUCTS.vet]
  },
  {
    id: 'demo3',
    title: 'Stressed Cat',
    score: 71,
    mood: 'Anxious',
    moodEmoji: '🙀',
    moodColor: 'yellow',
    visualAnalysis: {
      movement: 'Pacing, low to ground',
      posture: 'Tense posture, tail flicking rapidly',
      activity: 'Hyper-vigilant scanning'
    },
    voiceAnalysis: {
      vocalizations: 'Low growl, no meowing',
      breathing: 'Shallow, rapid breathing',
      pattern: 'Stress-purring at 28 Hz (not contentment range)'
    },
    summary: "Bella seems a little on edge today. Her tail flicking and specific purr frequency indicate she's trying to self-soothe in a stressful environment.",
    isHiddenPain: false,
    recommendations: [PRODUCTS.diffuser, PRODUCTS.calming]
  },
  {
    id: 'demo4',
    title: 'Breathing Alert',
    score: 48,
    mood: 'Urgent — Vet Recommended',
    moodEmoji: '🚨',
    moodColor: 'red',
    visualAnalysis: {
      movement: 'Lethargic, minimal movement',
      posture: 'Lying flat, neck extended',
      activity: 'Resting but chest rising fast'
    },
    voiceAnalysis: {
      vocalizations: 'None detected',
      breathing: 'Resting respiratory rate 44/min',
      pattern: 'Labored breathing sounds detected'
    },
    summary: "We noticed Bella's resting breathing rate is significantly higher than normal (over 30 breaths/min). This can be a sign of distress or illness.",
    isHiddenPain: false,
    recommendations: [PRODUCTS.vet]
  }
];

export const INITIAL_HISTORY: HistoryEntry[] = [
  { id: 'h1', date: 'Today', score: 92, mood: 'Happy', finding: 'Great energy levels' },
  { id: 'h2', date: '2 days ago', score: 88, mood: 'Calm', finding: 'Normal resting state' },
  { id: 'h3', date: '5 days ago', score: 85, mood: 'Playful', finding: 'Active and engaged' },
  { id: 'h4', date: '1 week ago', score: 76, mood: 'Tired', finding: 'Slightly lower energy' },
  { id: 'h5', date: '2 weeks ago', score: 90, mood: 'Happy', finding: 'Excellent mobility' },
  { id: 'h6', date: '3 weeks ago', score: 89, mood: 'Calm', finding: 'Normal vitals' },
  { id: 'h7', date: '1 month ago', score: 94, mood: 'Energetic', finding: 'Peak activity' },
];
