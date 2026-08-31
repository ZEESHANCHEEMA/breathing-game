import AsyncStorage from '@react-native-async-storage/async-storage';
import { STARTING_CREDITS } from '@/src/config/theme';
import type { PracticeSession, CompassEntry, JournalEntry, StressCompassCategory } from '@/src/types';

const STORAGE_KEYS = {
  SESSIONS: 'bg.sessions',
  CREDITS: 'bg.credits',
  COMPASS: 'bg.compass',
  JOURNAL: 'bg.journal',
} as const;

async function readJson<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch (error) {
    console.error(`Error reading ${key}:`, error);
    return fallback;
  }
}

async function writeJson<T>(key: string, data: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error writing ${key}:`, error);
    throw error;
  }
}

export const storageService = {
  // Sessions
  async getSessions(): Promise<PracticeSession[]> {
    return readJson<PracticeSession[]>(STORAGE_KEYS.SESSIONS, []);
  },

  async saveSession(input: {
    practiceId: number;
    duration: number;
  }): Promise<PracticeSession> {
    const sessions = await this.getSessions();
    const session: PracticeSession = {
      id: Date.now(),
      practiceId: input.practiceId,
      duration: input.duration,
      createdAt: new Date().toISOString(),
    };
    const updated = [session, ...sessions];
    await writeJson(STORAGE_KEYS.SESSIONS, updated);
    return session;
  },

  // Credits
  async getCredits(): Promise<number> {
    const value = await AsyncStorage.getItem(STORAGE_KEYS.CREDITS);
    if (value == null) {
      await this.setCredits(STARTING_CREDITS);
      return STARTING_CREDITS;
    }
    return Number(value) || 0;
  },

  async setCredits(value: number): Promise<number> {
    const credits = Math.max(0, value);
    await AsyncStorage.setItem(STORAGE_KEYS.CREDITS, String(credits));
    return credits;
  },

  // Compass
  async getCompassEntries(): Promise<CompassEntry[]> {
    return readJson<CompassEntry[]>(STORAGE_KEYS.COMPASS, []);
  },

  async upsertCompassEntry(input: {
    category: StressCompassCategory;
    intensity: number;
    day: number;
  }): Promise<CompassEntry[]> {
    const entries = await this.getCompassEntries();
    const existing = entries.find(
      (entry) => entry.category === input.category && entry.day === input.day,
    );
    const nextEntry: CompassEntry = {
      id: existing?.id ?? Date.now(),
      category: input.category,
      intensity: input.intensity,
      day: input.day,
      createdAt: new Date().toISOString(),
    };
    const updated = existing
      ? entries.map((entry) => (entry.id === existing.id ? nextEntry : entry))
      : [nextEntry, ...entries];
    await writeJson(STORAGE_KEYS.COMPASS, updated);
    return updated;
  },

  // Journal
  async getJournalEntries(): Promise<JournalEntry[]> {
    return readJson<JournalEntry[]>(STORAGE_KEYS.JOURNAL, []);
  },

  async saveJournalEntry(input: {
    title: string;
    content: string;
  }): Promise<JournalEntry[]> {
    const entries = await this.getJournalEntries();
    const entry: JournalEntry = {
      id: Date.now(),
      title: input.title,
      content: input.content,
      createdAt: new Date().toISOString(),
    };
    const updated = [entry, ...entries];
    await writeJson(STORAGE_KEYS.JOURNAL, updated);
    return updated;
  },

  // Clear all data
  async clearAll(): Promise<void> {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.SESSIONS,
      STORAGE_KEYS.CREDITS,
      STORAGE_KEYS.COMPASS,
      STORAGE_KEYS.JOURNAL,
    ]);
  },
};
