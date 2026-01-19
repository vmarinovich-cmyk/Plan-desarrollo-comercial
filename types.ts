
export interface Milestone {
  level: string;
  timeInPosition: string;
  education: string;
  objectives: string;
  performance: string;
}

export interface TrainingModule {
  category: 'Granos' | 'Logística' | 'Insumos';
  levels: {
    junior: string[];
    semiSr: string[];
    sr: string[];
  };
}

export interface SuccessStory {
  id: number;
  name: string;
  currentRole: string;
  startRole: string;
  years: number;
  quote: string;
  image: string;
}

export interface TimelineEvent {
  month: string;
  title: string;
  description: string;
}
