export interface ArchitecturalConcept {
  projectName: string;
  architecturalStyle: string;
  corePhilosophy: string;
  keyMaterials: string[];
  sustainabilityFeatures: string[];
  structuralSystem: string;
  estimatedComplexity: 'Low' | 'Medium' | 'High' | 'Visionary';
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  groundingUrls?: string[];
  isError?: boolean;
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}