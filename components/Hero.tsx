import React from 'react';
import { View } from '../App';
import { ArrowRight, Cpu, Globe, LayoutTemplate } from 'lucide-react';

interface HeroProps {
  onNavigate: (view: View) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 animate-fade-in">
      {/* Hero Section */}
      <div className="relative pt-12 pb-12 md:pt-24 md:pb-20">
        <div className="absolute top-0 right-0 -z-10 opacity-20">
           <svg width="400" height="400" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="#ec4899" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.1,-19.2,95.8,-5.3C93.5,8.6,82.2,21.5,71.6,32.6C61,43.7,51.1,53,40.3,61.2C29.5,69.4,17.8,76.5,4.9,68C-8,59.5,-22.1,35.4,-34.7,19.7C-47.3,4,-58.4,-3.3,-63.4,-15.2C-68.4,-27.1,-67.3,-43.6,-57.6,-53.1C-47.9,-62.6,-29.6,-65.1,-15.4,-67.8C-1.2,-70.5,29,-73.4,30.5,-83.6L44.7,-76.4Z" transform="translate(100 100)" />
          </svg>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 leading-tight">
          Architecture <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-arch-accent to-fuchsia-500">
            Reimagined
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-arch-muted max-w-2xl mb-10 leading-relaxed font-light">
          Blend human creativity with advanced AI reasoning. Generate concepts, critique designs, and explore architectural history in one unified workspace.
        </p>
        
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={() => onNavigate(View.CONCEPT)}
            className="px-8 py-4 bg-arch-accent hover:bg-pink-600 text-white rounded-full font-semibold text-lg transition-all flex items-center gap-2 shadow-lg shadow-pink-500/20"
          >
            Start Creating <ArrowRight className="w-5 h-5" />
          </button>
          <button 
            onClick={() => onNavigate(View.EXPLORER)}
            className="px-8 py-4 bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-600 rounded-full font-semibold text-lg transition-all"
          >
            Explore Styles
          </button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-arch-panel p-8 rounded-2xl border border-zinc-800 hover:border-arch-accent/50 transition-colors group">
          <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <LayoutTemplate className="text-arch-accent w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold mb-3">Concept Generation</h3>
          <p className="text-arch-muted">
            Transform abstract requirements into structured architectural briefs, material palettes, and spatial flows instantly.
          </p>
        </div>

        <div className="bg-arch-panel p-8 rounded-2xl border border-zinc-800 hover:border-arch-accent/50 transition-colors group">
          <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Cpu className="text-blue-500 w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold mb-3">AI Design Critique</h3>
          <p className="text-arch-muted">
            Upload sketches or renders. Get objective, constructive feedback on composition, form, and environmental context.
          </p>
        </div>

        <div className="bg-arch-panel p-8 rounded-2xl border border-zinc-800 hover:border-arch-accent/50 transition-colors group">
          <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Globe className="text-green-500 w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold mb-3">Knowledge Grounding</h3>
          <p className="text-arch-muted">
            Explore architectural history and facts backed by real-world data via Google Search grounding.
          </p>
        </div>
      </div>
    </div>
  );
};