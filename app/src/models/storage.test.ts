import { describe, test, expect, beforeEach, afterEach, jest } from '@jest/globals'

import { loadWords, saveWords } from './storage'

import type { Word } from './Word'

const initialWords: Word[] = [
  {
    id: '1',
    word: 'apple',
    translation: 'яблоко',
    context: 'I eat an apple.',
    contextTranslation: 'Я ем яблоко.',
    level: 'new',
    nextReview: 1000
  }
]

describe('storage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  test('возвращает начальный список, если сохранённых слов нет', () => {
    expect(loadWords(initialWords)).toEqual(initialWords)
  })

  test('загружает сохранённые слова из localStorage', () => {
    const savedWords = [
      { ...initialWords[0], level: 'learned' as const }
    ]

    localStorage.setItem('word-trainer-words', JSON.stringify(savedWords))

    expect(loadWords(initialWords)).toEqual(savedWords)
  })

  test('возвращает начальный список, если JSON повреждён', () => {
    localStorage.setItem('word-trainer-words', '{invalid json')

    expect(loadWords(initialWords)).toEqual(initialWords)
  })

  test('возвращает начальный список, если данные не являются массивом', () => {
    localStorage.setItem('word-trainer-words', JSON.stringify({ word: 'apple' }))

    expect(loadWords(initialWords)).toEqual(initialWords)
  })

  test('возвращает начальный список, если объект слова невалиден', () => {
    localStorage.setItem(
      'word-trainer-words',
      JSON.stringify([{ id: '1', word: 'apple' }])
    )

    expect(loadWords(initialWords)).toEqual(initialWords)
  })

  test('сохраняет слова в localStorage', () => {
    saveWords(initialWords)

    expect(
      JSON.parse(localStorage.getItem('word-trainer-words') || '[]')
    ).toEqual(initialWords)
  })

  test('не выбрасывает ошибку, если localStorage недоступен при загрузке', () => {
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Storage unavailable')
    })

    expect(loadWords(initialWords)).toEqual(initialWords)
  })

  test('не выбрасывает ошибку, если localStorage недоступен при сохранении', () => {
    jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage unavailable')
    })

    expect(() => saveWords(initialWords)).not.toThrow()
  })
})
