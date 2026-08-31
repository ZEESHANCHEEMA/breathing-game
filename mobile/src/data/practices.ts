import type { Practice, BreathPhase } from '@/src/types';

export const PRACTICES: Practice[] = [
  {
    id: 1,
    name: 'Box Breathing',
    description: 'Equal 4-count inhale, hold, exhale, and hold.',
    phases: [
      { type: 'inhale', seconds: 4 },
      { type: 'hold', seconds: 4 },
      { type: 'exhale', seconds: 4 },
      { type: 'hold', seconds: 4 },
    ],
  },
  {
    id: 2,
    name: '4-7-8',
    description: 'Inhale 4, hold 7, exhale 8 to settle the nervous system.',
    phases: [
      { type: 'inhale', seconds: 4 },
      { type: 'hold', seconds: 7 },
      { type: 'exhale', seconds: 8 },
    ],
  },
  {
    id: 3,
    name: 'Calm Release',
    description: 'Soft inhale, brief hold, longer exhale.',
    phases: [
      { type: 'inhale', seconds: 4 },
      { type: 'hold', seconds: 4 },
      { type: 'exhale', seconds: 6 },
    ],
  },
];

export function getPractice(id: number): Practice {
  return PRACTICES.find((practice) => practice.id === id) ?? PRACTICES[0];
}

export const PHASE_LABELS: Record<BreathPhase, string> = {
  inhale: 'Inhale',
  hold: 'Hold',
  exhale: 'Exhale',
};
