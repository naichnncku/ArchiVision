import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Hero } from './components/Hero';
import { ConceptGenerator } from './components/ConceptGenerator';
import { DesignCritique } from './components/DesignCritique';
import { StyleExplorer } from './components/StyleExplorer';

export enum View {
  HERO = 'HERO',
  CONCEPT = 'CONCEPT',
  CRITIQUE = 'CRITIQUE',
  EXPLORER = 'EXPLORER'
}

export default function App() {
  const [currentView, setCurrentView] = useState<View>(View.HERO);

  const renderView = () => {
    switch (currentView) {
      case View.HERO:
        return <Hero onNavigate={setCurrentView} />;
      case View.CONCEPT:
        return <ConceptGenerator />;
      case View.CRITIQUE:
        return <DesignCritique />;
      case View.EXPLORER:
        return <StyleExplorer />;
      default:
        return <Hero onNavigate={setCurrentView} />;
    }
  };

  return (
    <Layout currentView={currentView} onNavigate={setCurrentView}>
      {renderView()}
    </Layout>
  );
}