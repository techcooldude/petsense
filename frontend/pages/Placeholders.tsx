import React from 'react';
import { ShoppingBag, Stethoscope, Construction } from 'lucide-react';

const PlaceholderPage: React.FC<{ title: string, icon: React.ElementType, description: string }> = ({ title, icon: Icon, description }) => (
  <div className="flex flex-col items-center justify-center h-[70vh] p-6 text-center animate-fade-in">
    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6 text-gray-400">
      <Icon size={48} strokeWidth={1.5} />
    </div>
    <h1 className="text-2xl font-bold text-gray-900 mb-2">{title}</h1>
    <p className="text-gray-500 mb-8 max-w-xs">{description}</p>
    <div className="inline-flex items-center gap-2 text-sm font-medium text-petco-blue bg-blue-50 px-4 py-2 rounded-full">
      <Construction size={16} />
      Coming soon in full version
    </div>
  </div>
);

export const Shop: React.FC = () => (
  <PlaceholderPage 
    title="Curated Shop" 
    icon={ShoppingBag} 
    description="AI-curated products based on your pet's specific wellness history and breed." 
  />
);

export const Vet: React.FC = () => (
  <PlaceholderPage 
    title="Vetco Services" 
    icon={Stethoscope} 
    description="Book in-person visits or start a video consultation directly from your analysis results." 
  />
);
