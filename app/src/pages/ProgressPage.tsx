import { useState } from 'react'

import { ProgressBar, WordTable } from '@my-app/ui-library'

import { loadWords } from '../models/storage'

import type { Word } from '../models/Word'

const initialWords: Word[] = [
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

export const ProgressPage = () => {
  const [words] = useState<Word[]>(() => loadWords(initialWords))

  const newWords = words.filter((word) => word.level === 'new').length
  const hardWords = words.filter((word) => word.level === 'hard').length
  const learnedWords = words.filter((word) => word.level === 'learned').length

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', padding: '20px' }}>
      <h1>Ваш прогресс</h1>
      <ProgressBar current={learnedWords} total={words.length} />

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          flexWrap: 'wrap',
          margin: '30px 0'
        }}
      >
        <div>
          <h2>{newWords}</h2>
          <p>Новые слова</p>
        </div>

        <div>
          <h2>{hardWords}</h2>
          <p>Сложные слова</p>
        </div>

        <div>
          <h2>{learnedWords}</h2>
          <p>Выученные слова</p>
        </div>
      </div>

      <WordTable words={words} />
    </div>
  )
}
