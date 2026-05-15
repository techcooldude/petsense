# PetSense by Petco (Hackathon Prototype)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-repo/petsense)

A polished, mobile-first React SPA simulating an AI-powered pet wellness app. Built for a Petco hackathon.

## Features
- **7-Step Onboarding:** Beautiful pet profile creation.
- **AI Video Analysis Simulation:** 4-second loading sequence simulating visual and audio AI processing.
- **4 Hardcoded Scenarios:** Including a "Wow Moment" (Hidden Pain) where audio AI catches what humans miss.
- **Data Persistence:** Uses `localStorage` to save profiles and history. No backend required.
- **Admin Controls:** Hidden `/admin` view to switch demo scenarios on the fly.

## Tech Stack
- React 18 (ESM)
- Tailwind CSS
- Recharts
- Lucide React
- Framer Motion (simulated via CSS keyframes)

## How to Deploy to Vercel
This is a static Single Page Application (SPA) using standard HTML/JS/ESM. 
1. Push this code to a GitHub repository.
2. Import the project into Vercel.
3. Vercel will automatically detect it as a static site. No build command or environment variables are needed.
4. Deploy!

## Demo Guide
1. Open the app. Click "Get Started".
2. Use the "Use demo pet (Bella)" shortcut to skip onboarding.
3. On the Dashboard, click the gear icon (top right) to open the Admin panel.
4. Select "Hidden Pain" (or any other scenario).
5. Go back to Home, click "Start New Check-In".
6. Watch the analysis sequence and the resulting insights!
