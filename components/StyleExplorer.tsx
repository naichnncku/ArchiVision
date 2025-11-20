import React, { useState, useRef, useEffect } from 'react';
import { chatWithArchitect } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Send, User, Bot, Search, ExternalLink, AlertCircle } from 'lucide-react';

export const StyleExplorer: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: "Hello. I am your Architectural Historian. Ask me about styles (e.g., 'Origins of Art Deco'), specific buildings, or famous architects. I can verify facts with Google Search." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // Construct history for API format if needed, but service handles single turn logic for this demo 
      // to ensure search grounding works simply per query.
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.content }]
      }));

      const result = await chatWithArchitect(history, userMsg.content);
      
      // Extract sources
      const sources = result.groundingChunks?.map((c: any) => c.web?.uri).filter((u: any): u is string => typeof u === 'string') || [];
      const uniqueSources = Array.from(new Set(sources));

      const modelMsg: ChatMessage = {
        role: 'model',
        content: result.text || "I apologize, I couldn't find information on that.",
        groundingUrls: uniqueSources
      };

      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', content: "Connection error. Please try again.", isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-6rem)] flex flex-col animate-fade-in">
      <div className="mb-4">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Search className="w-6 h-6 text-arch-accent" /> Style Explorer
        </h2>
        <p className="text-sm text-arch-muted">Real-time architectural knowledge grounded in Google Search.</p>
      </div>

      {/* Chat Window */}
      <div className="flex-1 bg-arch-panel border border-zinc-800 rounded-xl overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.role === 'user' ? 'bg-zinc-700' : 'bg-arch-accent'
              }`}>
                {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              
              <div className={`max-w-[80%] space-y-2`}>
                <div className={`p-4 rounded-2xl ${
                  msg.role === 'user' 
                    ? 'bg-zinc-800 text-white rounded-tr-none' 
                    : msg.isError 
                      ? 'bg-red-900/30 border border-red-800 text-red-200 rounded-tl-none'
                      : 'bg-black/60 border border-zinc-800 text-zinc-200 rounded-tl-none shadow-sm'
                }`}>
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                </div>

                {/* Grounding Sources */}
                {msg.groundingUrls && msg.groundingUrls.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {msg.groundingUrls.map((url, i) => (
                      <a 
                        key={i}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs flex items-center gap-1 bg-zinc-900 hover:bg-zinc-800 text-arch-accent px-2 py-1 rounded border border-zinc-700 transition-colors truncate max-w-[200px]"
                      >
                        <ExternalLink className="w-3 h-3" />
                        {new URL(url).hostname}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-zinc-900 border-t border-zinc-800">
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about Brutalism, Zaha Hadid, or Sustainable Urbanism..."
              disabled={isLoading}
              className="w-full bg-black border border-zinc-700 rounded-full py-4 pl-6 pr-14 text-white placeholder-zinc-500 focus:ring-2 focus:ring-arch-accent focus:border-transparent outline-none transition-all"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="absolute right-2 top-2 bottom-2 bg-arch-accent hover:bg-pink-600 disabled:bg-zinc-800 text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};