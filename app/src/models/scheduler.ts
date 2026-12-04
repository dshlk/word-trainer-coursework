import type { Word, WordLevel } from './Word'

export type ReviewResult = 'learned' | 'hard'

const INTERVALS: Record<WordLevel, number> = {
  new: 1,
  hard: 3,
  learned: 7
}

const DAY_IN_MS = 24 * 60 * 60 * 1000

export const scheduleNextReview = (
  word: Word,
  result: ReviewResult
): Word => {
  const newLevel: WordLevel = result === 'hard' ? 'hard' : 'learned'

  const interval = result === 'hard'
    ? 1
    : word.level === 'new'
      ? INTERVALS.new
      : word.level === 'hard'
        ? INTERVALS.hard
        : INTERVALS.learned

  return {
    ...word,
    level: newLevel,
    nextReview: Date.now() + interval * DAY_IN_MS
  }
}