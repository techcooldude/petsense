import { Scenario } from '../types';

export const SCENARIOS: Record<string, Scenario> = {
  "happy": {
    scenarioId: "happy",
    wellnessScore: 92,
    mood: { label: "Happy and Energetic", emoji: "🟢" },
    visualAnalysis: {
      posture: "Relaxed and balanced",
      movement: "Smooth, symmetrical gait",
      behaviors: ["Tail wagging", "Playful bouncing", "Alert ears"],
      energyLevel: "High"
    },
    voiceAnalysis: {
      sounds: ["Excited playful barks at 0:02 and 0:05"],
      breathingRate: 22,
      breathingStatus: "Normal range",
      vocalMood: "Happy and engaged"
    },
    insight: "Bella is having a fantastic day! Her body language and voice both show a healthy, happy pup full of energy. Keep up whatever you're doing.",
    recommendations: [
      { type: "product", name: "Kong Classic Toy", price: 14.99, reason: "Match her playful energy" },
      { type: "product", name: "Outward Hound Puzzle Toy", price: 19.99, reason: "Keep her engaged mentally" },
      { type: "service", name: "Book a grooming session", price: 0, reason: "Pamper your happy girl" }
    ],
    vetFlag: false
  },
  "hidden_pain": {
    scenarioId: "hidden_pain",
    wellnessScore: 64,
    mood: { label: "Possible Discomfort", emoji: "🟡" },
    visualAnalysis: {
      posture: "Slight tension in shoulders",
      movement: "Subtle favoring of right hind leg detected",
      behaviors: ["Brief pauses while walking", "Hesitation on turns"],
      energyLevel: "Medium-low"
    },
    voiceAnalysis: {
      sounds: ["Soft whimpering detected at 0:03 and 0:07 — during weight-bearing"],
      breathingRate: 26,
      breathingStatus: "Normal range",
      vocalMood: "Pain vocalization pattern"
    },
    insight: "Bella's body looks mostly fine, but her voice tells a different story. We caught soft whimpering during steps that the human ear typically misses. This pattern suggests early joint discomfort.",
    recommendations: [
      { type: "product", name: "Cosequin DS Joint Supplement", price: 34.99, reason: "Support joint health" },
      { type: "product", name: "Frisco Orthopedic Memory Foam Bed", price: 89.99, reason: "Relieve pressure while resting" },
      { type: "service", name: "Book a Vetco consultation", price: 0, reason: "Get a professional check" }
    ],
    vetFlag: true,
    vetReason: "Pain vocalizations warrant a check within 1-2 weeks",
    wowCallout: "Our AI caught what humans typically miss — soft pain vocalizations at sub-audible volumes"
  },
  "stressed_cat": {
    scenarioId: "stressed_cat",
    wellnessScore: 71,
    mood: { label: "Anxious", emoji: "🟡" },
    visualAnalysis: {
      posture: "Tense, low to ground",
      movement: "Tail flicking, ears slightly back",
      behaviors: ["Hyper-vigilance", "Avoiding eye contact"],
      energyLevel: "Medium"
    },
    voiceAnalysis: {
      sounds: ["Purring detected — but at 28 Hz (stress range, not contentment)"],
      breathingRate: 32,
      breathingStatus: "Slightly elevated",
      vocalMood: "Stress purring — self-soothing behavior"
    },
    insight: "Bella looks calm and is purring, but her purr frequency is in the stress range — cats often purr to self-soothe when anxious, not because they're happy. Combined with her tense posture, she may be reacting to a recent change.",
    recommendations: [
      { type: "product", name: "Feliway Calming Diffuser", price: 28.99, reason: "Reduce environmental stress" },
      { type: "product", name: "Whisker City Hideaway Bed", price: 39.99, reason: "Safe space for retreat" },
      { type: "product", name: "Greenies Feline Calming Treats", price: 12.99, reason: "Quick relief during stress" }
    ],
    vetFlag: false,
    wowCallout: "Did you know? Cats purr when stressed too — our AI detects the difference"
  },
  "breathing_alert": {
    scenarioId: "breathing_alert",
    wellnessScore: 48,
    mood: { label: "Urgent — Vet Recommended", emoji: "🔴" },
    visualAnalysis: {
      posture: "Resting but chest rising rapidly",
      movement: "Minimal — appears tired",
      behaviors: ["Lying down", "Slight head extension to breathe"],
      energyLevel: "Low"
    },
    voiceAnalysis: {
      sounds: ["Audible breathing", "No vocalizations"],
      breathingRate: 44,
      breathingStatus: "ELEVATED — normal resting rate is under 30",
      vocalMood: "Quiet"
    },
    insight: "Bella appears calm, but her resting breathing rate is significantly elevated. This is a key cardiac and respiratory health signal that often indicates a need for prompt veterinary attention.",
    recommendations: [
      { type: "service", name: "Book Vetco appointment today", price: 0, reason: "Elevated resting respiratory rate", urgency: "high" },
      { type: "service", name: "24/7 Vet Chat", price: 9.99, reason: "Talk to a vet now" },
      { type: "action", name: "Monitor breathing rate hourly", price: 0, reason: "Track changes" }
    ],
    vetFlag: true,
    vetReason: "Resting respiratory rate above 40 bpm — see vet today",
    wowCallout: "This single signal can detect heart problems before any visible symptoms"
  }
};
