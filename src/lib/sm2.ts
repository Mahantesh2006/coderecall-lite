/**
 * SuperMemo SM-2 Spaced Repetition Algorithm Implementation
 * Calculates new interval, repetition count, easiness factor (efactor), and next review date.
 */

export interface SM2Input {
  quality: number; // 1 (Again), 3 (Hard), 4 (Good), 5 (Easy)
  repetition?: number;
  interval?: number;
  efactor?: number;
}

export interface SM2Output {
  repetition: number;
  interval: number;
  efactor: number;
  nextReview: Date;
  status: 'AGAIN' | 'HARD' | 'GOOD' | 'EASY';
}

export function calculateSM2({
  quality,
  repetition = 0,
  interval = 1,
  efactor = 2.5,
}: SM2Input): SM2Output {
  // Constrain quality between 1 and 5
  const q = Math.max(1, Math.min(5, Math.round(quality)));

  let newRepetition = repetition;
  let newInterval = interval;

  // Calculate new Easiness Factor (EF)
  // Formula: EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
  let newEfactor = efactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (newEfactor < 1.3) {
    newEfactor = 1.3; // Standard SM-2 lower bound limit
  }

  let status: 'AGAIN' | 'HARD' | 'GOOD' | 'EASY' = 'GOOD';

  if (q < 3) {
    // Quality < 3 means blackout / incorrect response
    newRepetition = 0;
    newInterval = 1; // Repeat next day (1 day)
    status = 'AGAIN';
  } else {
    // Quality >= 3 means correct response
    if (repetition === 0) {
      if (q === 3) newInterval = 1;
      else if (q === 4) newInterval = 2;
      else newInterval = 4; // Easy start
    } else if (repetition === 1) {
      if (q === 3) newInterval = 3;
      else if (q === 4) newInterval = 6;
      else newInterval = 12; // Easy second step
    } else {
      if (q === 3) {
        newInterval = Math.max(interval + 1, Math.round(interval * 1.2));
      } else if (q === 4) {
        newInterval = Math.max(interval + 1, Math.round(interval * newEfactor));
      } else {
        newInterval = Math.max(interval + 2, Math.round(interval * newEfactor * 1.3));
      }
    }
    newRepetition = repetition + 1;

    if (q === 3) status = 'HARD';
    else if (q === 4) status = 'GOOD';
    else status = 'EASY';
  }

  const nextReview = new Date();
  nextReview.setDate(nextReview.getDate() + newInterval);

  return {
    repetition: newRepetition,
    interval: newInterval,
    efactor: Number(newEfactor.toFixed(2)),
    nextReview,
    status,
  };
}

export function formatNextReviewRelative(nextReviewDate: string | Date): string {
  const target = new Date(nextReviewDate);
  const now = new Date();

  // Set both dates to midnight for clean day difference calculation
  target.setHours(0, 0, 0, 0);
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);

  const diffMs = target.getTime() - today.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) return 'TODAY';
  if (diffDays === 1) return 'Tomorrow';
  return `In ${diffDays} Days`;
}
