import type { PracticeSession } from '@/src/types';

function dayKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function getCurrentStreak(sessions: PracticeSession[]): number {
  const days = new Set(
    sessions.map((session) => dayKey(new Date(session.createdAt))),
  );
  let streak = 0;
  const cursor = new Date();

  if (!days.has(dayKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (days.has(dayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

export function getTodaySeconds(sessions: PracticeSession[]): number {
  const today = dayKey(new Date());
  return sessions
    .filter((session) => dayKey(new Date(session.createdAt)) === today)
    .reduce((sum, session) => sum + session.duration, 0);
}

export function getTotalSeconds(sessions: PracticeSession[]): number {
  return sessions.reduce((sum, session) => sum + session.duration, 0);
}

export function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes <= 0) return `${seconds}s`;
  return `${minutes}m ${seconds.toString().padStart(2, '0')}s`;
}
