import React from 'react';
import { Compass, PenTool, MessageSquare, Layers, Building2 } from 'lucide-react';
import { View } from '../App';

interface LayoutProps {
  children: React.ReactNode;
  currentView: View;
  onNavigate: (view: View) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, onNavigate }) => {
  const navItems = [
    { id: View.HERO, label: 'Home', icon: Compass },
    { id: View.CONCEPT, label: 'Concept Generator', icon: Layers },
    { id: View.CRITIQUE, label: 'Design Studio', icon: PenTool },
    { id: View.EXPLORER, label: 'Style Explorer', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-arch-dark text-arch-text selection:bg-arch-accent selection:text-white">
      {/* Sidebar / Mobile Header */}
      <aside className="w-full md:w-64 bg-arch-panel border-r border-zinc-800 flex-shrink-0 sticky top-0 z-50 md:h-screen flex flex-col">
        <div className="p-6 flex items-center gap-3 border-b border-zinc-800">
          <div className="w-10 h-10 bg-gradient-to-br from-arch-accent to-pink-700 rounded-lg flex items-center justify-center shadow-lg shadow-pink-900/50">
            <Building2 className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight">ArchiVision</h1>
            <p className="text-xs text-arch-muted tracking-widest uppercase">Studio AI</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                  isActive 
                    ? 'bg-arch-accent/10 text-arch-accent border-l-4 border-arch-accent' 
                    : 'text-arch-muted hover:bg-zinc-800 hover:text-white'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-arch-accent' : 'text-zinc-500 group-hover:text-white'}`} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-screen relative">
        <div className="max-w-7xl mx-auto p-6 md:p-12">
          {children}
        </div>
      </main>
    </div>
  );
};