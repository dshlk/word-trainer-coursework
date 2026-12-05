import { describe, test, expect, jest, afterEach } from '@jest/globals'

import { scheduleNextReview } from './scheduler'

import type { Word } from './Word'

const DAY_IN_MS = 24 * 60 * 60 * 1000

const createWord = (level: Word['level']): Word => ({
  id: '1',
  word: 'apple',
  translation: 'яблоко',
  context: 'I eat an apple.',
  contextTranslation: 'Я ем яблоко.',
  level,
  nextReview: Date.now()
})

describe('scheduleNextReview', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  test('назначает повтор нового слова через 1 день', () => {
    jest.spyOn(Date, 'now').mockReturnValue(1000)

    const word = createWord('new')
    const result = scheduleNextReview(word, 'learned')

    expect(result.level).toBe('learned')
    expect(result.nextReview).toBe(1000 + DAY_IN_MS)
  })

  test('назначает повтор сложного слова через 3 дня', () => {
    jest.spyOn(Date, 'now').mockReturnValue(1000)

    const word = createWord('hard')
    const result = scheduleNextReview(word, 'learned')

    expect(result.level).toBe('learned')
    expect(result.nextReview).toBe(1000 + 3 * DAY_IN_MS)
  })

  test('назначает повтор выученного слова через 7 дней', () => {
    jest.spyOn(Date, 'now').mockReturnValue(1000)

    const word = createWord('learned')
    const result = scheduleNextReview(word, 'learned')

    expect(result.level).toBe('learned')
    expect(result.nextReview).toBe(1000 + 7 * DAY_IN_MS)
  })

  test('назначает повтор через 1 день, если слово оказалось трудным', () => {
    jest.spyOn(Date, 'now').mockReturnValue(1000)

    const word = createWord('learned')
    const result = scheduleNextReview(word, 'hard')

    expect(result.level).toBe('hard')
    expect(result.nextReview).toBe(1000 + DAY_IN_MS)
  })

  test('не изменяет исходный объект слова', () => {
    jest.spyOn(Date, 'now').mockReturnValue(1000)

    const word = createWord('new')
    const originalWord = { ...word }

    scheduleNextReview(word, 'learned')

    expect(word).toEqual(originalWord)
  })

  test('сохраняет остальные свойства слова', () => {
    jest.spyOn(Date, 'now').mockReturnValue(1000)

    const word = createWord('new')
    const result = scheduleNextReview(word, 'learned')

    expect(result.id).toBe(word.id)
    expect(result.word).toBe(word.word)
    expect(result.translation).toBe(word.translation)
    expect(result.context).toBe(word.context)
    expect(result.contextTranslation).toBe(word.contextTranslation)
  })
})
