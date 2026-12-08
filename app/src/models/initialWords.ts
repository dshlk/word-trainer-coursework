import type { Word } from './Word'

export const initialWords: Word[] = [
  {
    id: '1',
    word: 'apple',
    translation: 'яблоко',
    context: 'I eat an apple every day.',
    contextTranslation: 'Я ем яблоко каждый день.',
    level: 'new',
    nextReview: Date.now()
  },
  {
    id: '2',
    word: 'book',
    translation: 'книга',
    context: 'I read an interesting book.',
    contextTranslation: 'Я читаю интересную книгу.',
    level: 'new',
    nextReview: Date.now()
  },
  {
    id: '3',
    word: 'beautiful',
    translation: 'красивый',
    context: 'This is a beautiful city.',
    contextTranslation: 'Это красивый город.',
    level: 'new',
    nextReview: Date.now()
  }
]
