
import { useState } from 'react'

import { Button, WordCard } from '@my-app/ui-library'
import { Link } from 'react-router-dom'

import { scheduleNextReview } from '../models/scheduler'
import { loadWords, saveWords } from '../models/storage'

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

export const StudyPage = () => {
  const [words, setWords] = useState<Word[]>(() =>
    loadWords(initialWords)
  )

  const [queue, setQueue] = useState<string[]>(() =>
    words
      .filter((word) => word.nextReview <= Date.now())
      .map((word) => word.id)
  )

  const [retriedWordIds, setRetriedWordIds] = useState<string[]>([])

  const currentWord = words.find((word) => word.id === queue[0])

  const handleReview = (result: 'learned' | 'hard') => {
    if (!currentWord) {
      return
    }

    const updatedWord = scheduleNextReview(currentWord, result)

    const updatedWords = words.map((word) =>
      word.id === currentWord.id ? updatedWord : word
    )

    setWords(updatedWords)
    saveWords(updatedWords)

    const remainingQueue = queue.slice(1)

    if (
      result === 'hard' &&
      !retriedWordIds.includes(currentWord.id)
    ) {
      setQueue([...remainingQueue, currentWord.id])

      setRetriedWordIds((previousIds) => [
        ...previousIds,
        currentWord.id
      ])
    } else {
      setQueue(remainingQueue)
    }
  }

  if (!currentWord) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>Вы повторили все слова!</h1>
        <p>Отличная работа! На сегодня обучение завершено.</p>

        <Link to="/">
          Вернуться на главную
        </Link>
      </div>
    )
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', padding: '20px' }}>
      <h1>Изучение слов</h1>

      <p>Осталось карточек: {queue.length}</p>

      <WordCard
        key={currentWord.id}
        word={currentWord.word}
        translation={currentWord.translation}
        context={currentWord.context}
        contextTranslation={currentWord.contextTranslation}
      />

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '15px',
          marginTop: '25px'
        }}
      >
        <Button
          variant="secondary"
          onClick={() => handleReview('hard')}
        >
          Трудно
        </Button>

        <Button onClick={() => handleReview('learned')}>
          Выучил
        </Button>
      </div>
    </div>
  )
}
