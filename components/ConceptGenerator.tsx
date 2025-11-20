import React, { useState } from 'react';
import { generateConcept } from '../services/geminiService';
import { ArchitecturalConcept } from '../types';
import { Loader2, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';

export const ConceptGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [concept, setConcept] = useState<ArchitecturalConcept | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsLoading(true);
    setError(null);
    setConcept(null);

    try {
      const result = await generateConcept(prompt);
      setConcept(result);
    } catch (err) {
      setError("Failed to generate concept. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold">Architectural Concept Studio</h2>
        <p className="text-arch-muted">Describe your vision, site constraints, or functional requirements. Gemini will structure a professional concept for you.</p>
      </div>

      {/* Input Area */}
      <div className="bg-arch-panel p-6 rounded-2xl border border-zinc-800 shadow-xl">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g. A sustainable library in Kyoto using timber and glass, focusing on quiet contemplation areas and natural light..."
          className="w-full h-32 bg-black border border-zinc-700 rounded-xl p-4 text-white placeholder-zinc-500 focus:ring-2 focus:ring-arch-accent focus:border-transparent transition-all resize-none"
        />
        <div className="flex justify-end mt-4">
          <button
            onClick={handleGenerate}
            disabled={isLoading || !prompt.trim()}
            className="bg-arch-accent hover:bg-pink-600 disabled:bg-zinc-800 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all"
          >
            {isLoading ? (
              <><Loader2 className="w-5 h-5 animate-spin" /> Generating Concept...</>
            ) : (
              <><Sparkles className="w-5 h-5" /> Generate Blueprint</>
            )}
          </button>
        </div>
        {error && (
          <div className="mt-4 p-3 bg-red-900/20 border border-red-900 rounded-lg flex items-center gap-2 text-red-400">
            <AlertCircle className="w-5 h-5" /> {error}
          </div>
        )}
      </div>

      {/* Result Area */}
      {concept && (
        <div className="space-y-6 animate-slide-up">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
            <h3 className="text-2xl font-bold text-white">{concept.projectName}</h3>
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
              concept.estimatedComplexity === 'Visionary' ? 'border-purple-500 text-purple-400 bg-purple-500/10' : 
              concept.estimatedComplexity === 'High' ? 'border-red-500 text-red-400 bg-red-500/10' : 
              'border-green-500 text-green-400 bg-green-500/10'
            }`}>
              {concept.estimatedComplexity} Complexity
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Main Column */}
            <div className="md:col-span-2 space-y-6">
              <div className="bg-black/50 p-6 rounded-xl border border-zinc-800">
                <h4 className="text-arch-accent font-bold uppercase text-xs tracking-widest mb-3">Philosophy</h4>
                <p className="text-lg leading-relaxed font-light">{concept.corePhilosophy}</p>
              </div>

              <div className="bg-black/50 p-6 rounded-xl border border-zinc-800">
                <h4 className="text-arch-accent font-bold uppercase text-xs tracking-widest mb-3">Structural System</h4>
                <p className="text-zinc-300">{concept.structuralSystem}</p>
              </div>
            </div>

            {/* Side Column */}
            <div className="space-y-6">
              <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                <h4 className="text-arch-accent font-bold uppercase text-xs tracking-widest mb-4">Material Palette</h4>
                <ul className="space-y-2">
                  {concept.keyMaterials.map((mat, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-zinc-300">
                      <div className="w-2 h-2 bg-zinc-600 rounded-full" />
                      {mat}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                <h4 className="text-green-500 font-bold uppercase text-xs tracking-widest mb-4">Sustainability</h4>
                <ul className="space-y-2">
                  {concept.sustainabilityFeatures.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
              
               <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                <h4 className="text-blue-400 font-bold uppercase text-xs tracking-widest mb-4">Style</h4>
                <p className="text-xl font-serif italic text-zinc-200">{concept.architecturalStyle}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};