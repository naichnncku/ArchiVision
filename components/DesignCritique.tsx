import React, { useState, useRef } from 'react';
import { analyzeDesign, editArchitecturalImage } from '../services/geminiService';
import { Upload, Image as ImageIcon, X, Loader2, Bot, Wand2, Layers, Download } from 'lucide-react';

type Mode = 'critique' | 'edit';

export const DesignCritique: React.FC = () => {
  const [mode, setMode] = useState<Mode>('critique');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  
  // Critique State
  const [context, setContext] = useState('');
  const [critique, setCritique] = useState<string | null>(null);
  
  // Edit State
  const [editPrompt, setEditPrompt] = useState('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        // Extract raw base64 (remove data:image/xxx;base64,)
        const base64Data = base64String.split(',')[1];
        setSelectedImage(base64Data);
        setMimeType(file.type);
        setCritique(null);
        setGeneratedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAction = async () => {
    if (!selectedImage) return;

    setIsLoading(true);
    try {
      if (mode === 'critique') {
        const result = await analyzeDesign(selectedImage, mimeType, context);
        setCritique(result);
      } else {
        const result = await editArchitecturalImage(selectedImage, mimeType, editPrompt);
        setGeneratedImage(result);
      }
    } catch (err) {
      console.error(err);
      if (mode === 'critique') {
        setCritique("Error analyzing image. Please try again.");
      } else {
        // Show error in edit area (could use toast, but simple alert for now in console/UI)
        alert("Error generating image variation.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    setMimeType('');
    setCritique(null);
    setGeneratedImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="max-w-6xl mx-auto h-full flex flex-col md:flex-row gap-6 animate-fade-in">
      {/* Left Panel: Upload & Controls */}
      <div className="w-full md:w-1/3 space-y-6 flex flex-col">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">Design Studio</h2>
          <p className="text-arch-muted text-sm">Upload a design to analyze or remix it with AI.</p>
        </div>

        {/* Mode Toggle */}
        <div className="flex bg-zinc-900 p-1 rounded-lg border border-zinc-800">
          <button
            onClick={() => setMode('critique')}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all flex items-center justify-center gap-2 ${
              mode === 'critique' 
                ? 'bg-arch-accent text-white shadow-lg shadow-pink-900/20' 
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Bot className="w-4 h-4" /> Critique
          </button>
          <button
            onClick={() => setMode('edit')}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all flex items-center justify-center gap-2 ${
              mode === 'edit' 
                ? 'bg-arch-accent text-white shadow-lg shadow-pink-900/20' 
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Wand2 className="w-4 h-4" /> Remix
          </button>
        </div>

        {/* Upload Area */}
        <div 
          className={`border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center text-center transition-colors h-48 relative flex-shrink-0 ${
            selectedImage ? 'border-arch-accent bg-black' : 'border-zinc-700 hover:border-zinc-500 hover:bg-zinc-800/50'
          }`}
        >
          {selectedImage ? (
            <div className="relative w-full h-full">
              <img 
                src={`data:${mimeType};base64,${selectedImage}`} 
                alt="Upload preview" 
                className="w-full h-full object-contain rounded-lg"
              />
              <button 
                onClick={clearImage}
                className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 shadow-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div onClick={() => fileInputRef.current?.click()} className="cursor-pointer w-full h-full flex flex-col items-center justify-center">
              <Upload className="w-8 h-8 text-zinc-500 mb-3" />
              <p className="text-zinc-300 font-medium text-sm">Click to upload</p>
              <p className="text-zinc-500 text-xs mt-1">JPG, PNG supported</p>
            </div>
          )}
          <input 
            ref={fileInputRef}
            type="file" 
            accept="image/*" 
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {/* Context / Prompt Input */}
        <div className="space-y-2 flex-1">
          <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
            {mode === 'critique' ? <Layers className="w-4 h-4"/> : <Wand2 className="w-4 h-4"/>}
            {mode === 'critique' ? 'Context for Critic' : 'Edit Instructions'}
          </label>
          <textarea
            value={mode === 'critique' ? context : editPrompt}
            onChange={(e) => mode === 'critique' ? setContext(e.target.value) : setEditPrompt(e.target.value)}
            placeholder={mode === 'critique' 
              ? "e.g., This is a brutalist museum. Is the entrance too imposing?" 
              : "e.g., Change the concrete to warm timber, add a sunset background, make it futuristic..."
            }
            className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-sm text-white focus:border-arch-accent outline-none resize-none h-32 focus:ring-1 focus:ring-arch-accent"
          />
        </div>

        <button
          onClick={handleAction}
          disabled={!selectedImage || isLoading || (mode === 'edit' && !editPrompt)}
          className="w-full bg-arch-accent hover:bg-pink-600 disabled:bg-zinc-800 disabled:cursor-not-allowed text-white py-3 rounded-lg font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-pink-900/20"
        >
          {isLoading ? <Loader2 className="animate-spin w-5 h-5" /> : mode === 'critique' ? <Bot className="w-5 h-5" /> : <Wand2 className="w-5 h-5" />}
          {mode === 'critique' ? 'Analyze Design' : 'Generate Variation'}
        </button>
      </div>

      {/* Right Panel: Output */}
      <div className="w-full md:w-2/3 bg-arch-panel border border-zinc-800 rounded-xl p-6 md:p-8 min-h-[500px] flex flex-col relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute top-0 right-0 p-4 opacity-5">
          {mode === 'critique' ? <Bot className="w-32 h-32" /> : <Wand2 className="w-32 h-32" />}
        </div>

        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-zinc-300 z-10">
          <ImageIcon className="w-5 h-5" /> {mode === 'critique' ? 'Critique Report' : 'Generated Result'}
        </h3>
        
        <div className="flex-1 bg-black/50 rounded-lg border border-zinc-800 overflow-hidden relative z-10">
          {isLoading ? (
            <div className="h-full flex flex-col items-center justify-center text-zinc-500 space-y-4 p-8">
              <Loader2 className="w-8 h-8 animate-spin text-arch-accent" />
              <p>{mode === 'critique' ? 'Analyzing composition and materiality...' : 'Remixing design with new parameters...'}</p>
            </div>
          ) : mode === 'critique' ? (
            /* Critique View */
            <div className="h-full overflow-y-auto p-6 custom-markdown">
               {critique ? (
                <div className="prose prose-invert max-w-none prose-headings:text-arch-accent prose-strong:text-white">
                   {critique.split('\n').map((line, i) => (
                     <p key={i} className="mb-2">{line}</p>
                   ))}
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-zinc-600 italic">
                  Upload an image to receive professional feedback.
                </div>
              )}
            </div>
          ) : (
            /* Edit View */
            <div className="h-full flex items-center justify-center bg-black/20">
              {generatedImage ? (
                <div className="relative w-full h-full flex flex-col">
                   <img 
                    src={`data:image/png;base64,${generatedImage}`} 
                    alt="Generated Variation" 
                    className="w-full h-full object-contain bg-black"
                  />
                  <div className="absolute bottom-4 right-4 flex gap-2">
                    <a 
                      href={`data:image/png;base64,${generatedImage}`}
                      download="remix-arch-studio.png"
                      className="bg-black/80 hover:bg-arch-accent text-white p-2 rounded-full backdrop-blur-md border border-white/10 transition-all"
                      title="Download Image"
                    >
                      <Download className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              ) : (
                <div className="text-zinc-600 italic p-8 text-center">
                  <Wand2 className="w-12 h-12 mx-auto mb-4 opacity-20" />
                  <p>Enter instructions and click 'Generate Variation' to edit the image.</p>
                  <p className="text-xs mt-2 text-zinc-700">Powered by Gemini Flash Image</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};