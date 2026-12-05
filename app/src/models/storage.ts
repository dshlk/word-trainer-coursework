import type { Word } from './Word'

const STORAGE_KEY = 'word-trainer-words'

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

export const loadWords = (initialWords: Word[]): Word[] => {
  try {
    const savedWords = localStorage.getItem(STORAGE_KEY)

    if (savedWords === null) {
      return initialWords
    }

    const parsedWords: unknown = JSON.parse(savedWords)

    if (
      Array.isArray(parsedWords) &&
      parsedWords.every(isWord)
    ) {
      return parsedWords
    }

    return initialWords
  } catch {
    return initialWords
  }
}

export const saveWords = (words: Word[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(words))
  } catch {
    // Если браузер не разрешает сохранение, приложение продолжит работу.
  }
}
