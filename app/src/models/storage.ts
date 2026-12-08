import type { Word } from './Word'

const STORAGE_KEY = 'word-trainer-words'

const getUserStorageKey = (userId: string) =>
  `word-trainer-words-${userId}`

const isWord = (value: unknown): value is Word => {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const word = value as Record<string, unknown>

  return (
    typeof word.id === 'string' &&
    typeof word.word === 'string' &&
    typeof word.translation === 'string' &&
    typeof word.context === 'string' &&
    typeof word.contextTranslation === 'string' &&
    (word.level === 'new' ||
      word.level === 'hard' ||
      word.level === 'learned') &&
    typeof word.nextReview === 'number'
  )
}

const parseWords = (data: string | null): Word[] | null => {
  if (!data) {
    return null
  }

  try {
    const parsed: unknown = JSON.parse(data)

    if (Array.isArray(parsed) && parsed.every(isWord)) {
      return parsed
    }

    return null
  } catch {
    return null
  }
}

export const loadWords = (
  initialWords: Word[],
  userId?: string
): Word[] => {
  try {
    if (!userId) {
      return parseWords(localStorage.getItem(STORAGE_KEY)) ?? initialWords
    }

    const userKey = getUserStorageKey(userId)
    const userWords = parseWords(localStorage.getItem(userKey))

    if (userWords !== null) {
      return userWords
    }

    const oldWords = parseWords(localStorage.getItem(STORAGE_KEY))

    if (oldWords !== null) {
      localStorage.setItem(userKey, JSON.stringify(oldWords))
      localStorage.removeItem(STORAGE_KEY)

      return oldWords
    }

    return initialWords
  } catch {
    return initialWords
  }
}

export const saveWords = (
  words: Word[],
  userId?: string
): void => {
  try {
    const key = userId ? getUserStorageKey(userId) : STORAGE_KEY

    localStorage.setItem(key, JSON.stringify(words))
  } catch {
    // Если браузер не разрешает сохранение, приложение продолжит работу.
  }
}

export const resetUserProgress = (userId: string): void => {
  const userKey = getUserStorageKey(userId)

  const words = parseWords(localStorage.getItem(userKey))

  if (words === null) {
    return
  }

  const resetWords = words.map((word) => ({
    ...word,
    level: 'new' as const,
    nextReview: Date.now()
  }))

  localStorage.setItem(userKey, JSON.stringify(resetWords))
}
