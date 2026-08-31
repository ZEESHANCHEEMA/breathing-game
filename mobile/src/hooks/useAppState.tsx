import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { FEATURE_COSTS } from '@/src/config/theme';
import type { StressCompassCategory, PracticeSession, CompassEntry, JournalEntry } from '@/src/types';
import { storageService } from '@/src/services/storage';

type AppStateContextValue = {
  ready: boolean;
  credits: number;
  sessions: PracticeSession[];
  compass: CompassEntry[];
  journal: JournalEntry[];
  completeSession: (input: {
    practiceId: number;
    duration: number;
  }) => Promise<{ ok: boolean; message?: string }>;
  saveCompass: (input: {
    category: StressCompassCategory;
    intensity: number;
    day: number;
  }) => Promise<void>;
  addJournal: (input: { title: string; content: string }) => Promise<void>;
};

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [credits, setCreditsState] = useState(0);
  const [sessions, setSessions] = useState<PracticeSession[]>([]);
  const [compass, setCompass] = useState<CompassEntry[]>([]);
  const [journal, setJournal] = useState<JournalEntry[]>([]);

  useEffect(() => {
    Promise.all([
      storageService.getCredits(),
      storageService.getSessions(),
      storageService.getCompassEntries(),
      storageService.getJournalEntries(),
    ])
      .then(([nextCredits, nextSessions, nextCompass, nextJournal]) => {
        setCreditsState(nextCredits);
        setSessions(nextSessions);
        setCompass(nextCompass);
        setJournal(nextJournal);
        setReady(true);
      })
      .catch((error) => {
        console.error('Failed to load app state:', error);
        setReady(true);
      });
  }, []);

  const completeSession = useCallback(
    async (input: { practiceId: number; duration: number }) => {
      const cost = FEATURE_COSTS.BREATHING_EXERCISE;
      const current = await storageService.getCredits();
      
      if (current < cost) {
        return {
          ok: false,
          message: `Breathing exercises cost ${cost} credits. You have ${current}.`,
        };
      }

      const session = await storageService.saveSession(input);
      const nextCredits = await storageService.setCredits(current - cost);
      setSessions((prev) => [session, ...prev]);
      setCreditsState(nextCredits);
      return { ok: true };
    },
    [],
  );

  const saveCompass = useCallback(
    async (input: {
      category: StressCompassCategory;
      intensity: number;
      day: number;
    }) => {
      const next = await storageService.upsertCompassEntry(input);
      setCompass(next);
    },
    [],
  );

  const addJournal = useCallback(
    async (input: { title: string; content: string }) => {
      const next = await storageService.saveJournalEntry(input);
      setJournal(next);
    },
    [],
  );

  const value = useMemo(
    () => ({
      ready,
      credits,
      sessions,
      compass,
      journal,
      completeSession,
      saveCompass,
      addJournal,
    }),
    [
      ready,
      credits,
      sessions,
      compass,
      journal,
      completeSession,
      saveCompass,
      addJournal,
    ],
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState(): AppStateContextValue {
  const value = useContext(AppStateContext);
  if (!value) {
    throw new Error('useAppState must be used inside AppStateProvider');
  }
  return value;
}
