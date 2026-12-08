import { useState } from 'react'

import { Button, WordCard } from '@my-app/ui-library'
import { Link } from 'react-router-dom'

import { initialWords } from '../models/initialWords'
import { scheduleNextReview } from '../models/scheduler'
import { loadWords, saveWords } from '../models/storage'

import type { Word } from '../models/Word'

interface StudyPageProps {
  userId?: string
}

export const StudyPage = ({ userId }: StudyPageProps) => {
  const [words, setWords] = useState<Word[]>(() =>
    loadWords(initialWords, userId)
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
    saveWords(updatedWords, userId)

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

  if (!userId) {
    return (
      <main className="study-page">
        <section className="study-complete">
          <h1>Сначала войди в аккаунт</h1>
          <p className="study-description">
            Чтобы сохранять личный прогресс обучения, необходимо войти
            или создать аккаунт.
          </p>
          <Link to="/auth" className="study-home-link">
            <Button>Войти или зарегистрироваться</Button>
          </Link>
        </section>
      </main>
    )
  }

  if (!currentWord) {
    return (
      <main className="study-page">
        <section className="study-complete">
          <span className="study-decoration">❀</span>

          <p className="study-eyebrow">A LITTLE STEP FORWARD</p>

          <h1>Ты большой молодец!</h1>

          <div className="study-divider">
            ✿ ───── ❀ ───── ✿
          </div>

          <p className="study-description">
            Ты повторил все слова, которые были запланированы на сегодня.
            Отличная работа! Самое время немного отдохнуть.
          </p>

          <Link to="/" className="study-home-link">
            <Button>Вернуться на главную</Button>
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className="study-page">
      <section className="study-header">
        <p className="study-eyebrow">YOUR LANGUAGE JOURNEY</p>

        <h1>Время учить новые слова</h1>

        <p className="study-description">
          Не торопись, вспоминай и постепенно пополняй свой словарный запас.
        </p>
      </section>

      <section className="study-panel">
        <div className="study-progress">
          <span>Твой сегодняшний урок</span>

          <span className="study-counter">
            Осталось: {queue.length}
          </span>
        </div>

        <div className="study-progress-track">
          <div
            className="study-progress-fill"
            style={{
              width: `${Math.max(
                0,
                ((words.length - queue.length) / Math.max(words.length, 1)) * 100
              )}%`
            }}
          />
        </div>

        <div className="study-card-wrapper">
          <WordCard
            key={currentWord.id}
            word={currentWord.word}
            translation={currentWord.translation}
            context={currentWord.context}
            contextTranslation={currentWord.contextTranslation}
          />
        </div>

        <p className="study-question">
          Насколько хорошо ты запомнил это слово?
        </p>

        <div className="study-actions">
          <Button
            variant="secondary"
            onClick={() => handleReview('hard')}
          >
            Нужно повторить
          </Button>

          <Button onClick={() => handleReview('learned')}>
            Я запомнил!
          </Button>
        </div>

        <p className="study-hint">
          Если слово пока даётся сложно — ничего страшного.
          Оно обязательно встретится тебе снова.
        </p>
      </section>
    </main>
  )
}
