export type BreathPhase = 'inhale' | 'hold' | 'exhale';

export type Practice = {
  id: number;
  name: string;
  description: string;
  phases: { type: BreathPhase; seconds: number }[];
};

export type PracticeSession = {
  id: number;
  practiceId: number | null;
  duration: number;
  createdAt: string;
};

export type StressCompassCategory =
  | 'WORK_CAREER'
  | 'RELATIONSHIPS_BELONGING'
  | 'MONEY_SECURITY'
  | 'HEALTH_BODY'
  | 'TIME_CONTROL'
  | 'SELF_WORTH_IDENTITY'
  | 'CHANGE_UNCERTAINTY'
  | 'ENVIRONMENT_OVERSTIMULATION'
  | 'FAMILY_RESPONSIBILITY'
  | 'PURPOSE_MEANING';

export type CompassEntry = {
  id: number;
  category: StressCompassCategory;
  intensity: number;
  day: number;
  createdAt: string;
};

export type JournalEntry = {
  id: number;
  title: string;
  content: string;
  createdAt: string;
};

export type AppState = {
  credits: number;
  sessions: PracticeSession[];
  compass: CompassEntry[];
  journal: JournalEntry[];
};
