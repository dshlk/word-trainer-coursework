import { useState } from 'react'

import { Button } from '@my-app/ui-library'
import { Link } from 'react-router-dom'

import { initialWords } from '../models/initialWords'
import { loadWords, saveWords } from '../models/storage'

import type { Word } from '../models/Word'

interface ProgressPageProps {
  userId?: string
}

export const ProgressPage = ({ userId }: ProgressPageProps) => {
  const [words, setWords] = useState<Word[]>(() =>
    userId ? loadWords(initialWords, userId) : []
  )

  const [word, setWord] = useState('')
  const [translation, setTranslation] = useState('')
  const [context, setContext] = useState('')
  const [contextTranslation, setContextTranslation] = useState('')

  const [editingWordId, setEditingWordId] = useState<string | null>(null)
  const [editWord, setEditWord] = useState('')
  const [editTranslation, setEditTranslation] = useState('')
  const [editContext, setEditContext] = useState('')
  const [editContextTranslation, setEditContextTranslation] = useState('')

  const handleAddWord = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (
      !userId ||
      !word.trim() ||
      !translation.trim() ||
      !context.trim() ||
      !contextTranslation.trim()
    ) {
      return
    }

    const newWord: Word = {
      id: crypto.randomUUID(),
      word: word.trim(),
      translation: translation.trim(),
      context: context.trim(),
      contextTranslation: contextTranslation.trim(),
      level: 'new',
      nextReview: Date.now()
    }

    const updatedWords = [...words, newWord]

    setWords(updatedWords)
    saveWords(updatedWords, userId)

    setWord('')
    setTranslation('')
    setContext('')
    setContextTranslation('')
  }

  const handleStartEditing = (word: Word) => {
    setEditingWordId(word.id)
    setEditWord(word.word)
    setEditTranslation(word.translation)
    setEditContext(word.context)
    setEditContextTranslation(word.contextTranslation)
  }

  const handleCancelEditing = () => {
    setEditingWordId(null)
    setEditWord('')
    setEditTranslation('')
    setEditContext('')
    setEditContextTranslation('')
  }

  const handleSaveEditing = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (
      !userId ||
      !editingWordId ||
      !editWord.trim() ||
      !editTranslation.trim() ||
      !editContext.trim() ||
      !editContextTranslation.trim()
    ) {
      return
    }

    const updatedWords = words.map((item) =>
      item.id === editingWordId
        ? {
          ...item,
          word: editWord.trim(),
          translation: editTranslation.trim(),
          context: editContext.trim(),
          contextTranslation: editContextTranslation.trim()
        }
        : item
    )

    setWords(updatedWords)
    saveWords(updatedWords, userId)
    handleCancelEditing()
  }

  const handleDeleteWord = (wordId: string) => {
    if (!userId) {
      return
    }

    const confirmed = window.confirm(
      'Ты действительно хочешь удалить это слово из своего словаря? Это действие нельзя отменить.'
    )

    if (!confirmed) {
      return
    }

    const updatedWords = words.filter((item) => item.id !== wordId)

    setWords(updatedWords)
    saveWords(updatedWords, userId)

    if (editingWordId === wordId) {
      handleCancelEditing()
    }
  }

  if (!userId) {
    return (
      <main className="progress-page">
        <header className="progress-header">
          <p className="progress-eyebrow">YOUR LITTLE ACHIEVEMENTS</p>
          <h1>Твой прогресс</h1>
          <p>Войди в аккаунт, чтобы увидеть личную статистику.</p>
          <Link to="/auth">
            <Button>Войти или зарегистрироваться</Button>
          </Link>
        </header>
      </main>
    )
  }

  const totalWords = words.length

  const newWords = words.filter((word) => word.level === 'new')
  const hardWords = words.filter((word) => word.level === 'hard')
  const learnedWords = words.filter((word) => word.level === 'learned')

  const learnedPercentage =
    totalWords > 0
      ? Math.round((learnedWords.length / totalWords) * 100)
      : 0

  const newPercentage =
    totalWords > 0 ? (newWords.length / totalWords) * 100 : 0

  const hardPercentage =
    totalWords > 0 ? (hardWords.length / totalWords) * 100 : 0

  const learnedChartPercentage =
    totalWords > 0 ? (learnedWords.length / totalWords) * 100 : 0

  const chartBackground =
    totalWords === 0
      ? '#f8e6ed'
      : `conic-gradient(
          #d987a9 0% ${newPercentage}%,
          #bd829c ${newPercentage}% ${newPercentage + hardPercentage}%,
          #edc3d4 ${newPercentage + hardPercentage}% 100%
        )`

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long'
    })
  }

  return (
    <main className="progress-page">
      <header className="progress-header">
        <p className="progress-eyebrow">YOUR LITTLE ACHIEVEMENTS</p>
        <h1>Твой прогресс</h1>
        <p>
          Каждый выученный термин — ещё один маленький шаг вперёд.
        </p>
      </header>

      <section className="progress-overview">
        <div className="progress-overview-heading">
          <div>
            <p className="progress-eyebrow">ТВОИ РЕЗУЛЬТАТЫ</p>
            <h2>Общая статистика</h2>
          </div>
          <span className="progress-flower">❀</span>
        </div>

        <div className="progress-overview-content">
          <div
            className="progress-donut"
            style={{ background: chartBackground }}
            role="img"
            aria-label={`Всего слов: ${totalWords}. Новых: ${newWords.length}. Сложных: ${hardWords.length}. Выученных: ${learnedWords.length}.`}
          >
            <div className="progress-donut-inner">
              <strong>{learnedPercentage}%</strong>
              <span>выучено</span>
            </div>
          </div>

          <div className="progress-legend">
            <div className="progress-legend-item">
              <span className="legend-dot legend-new" />
              <span>Новые слова</span>
              <strong>{newWords.length}</strong>
            </div>

            <div className="progress-legend-item">
              <span className="legend-dot legend-hard" />
              <span>Сложные слова</span>
              <strong>{hardWords.length}</strong>
            </div>

            <div className="progress-legend-item">
              <span className="legend-dot legend-learned" />
              <span>Выученные слова</span>
              <strong>{learnedWords.length}</strong>
            </div>

            <div className="progress-total">
              Всего слов в словаре: <strong>{totalWords}</strong>
            </div>
          </div>
        </div>

        <div className="progress-bar-caption">
          <span>Освоение словаря</span>
          <strong>{learnedPercentage}%</strong>
        </div>

        <div className="progress-main-track">
          <div
            className="progress-main-fill"
            style={{ width: `${learnedPercentage}%` }}
          />
        </div>
      </section>

      <section className="progress-statistics">
        <article className="progress-stat-card stat-new">
          <span className="stat-decoration">✿</span>
          <strong>{newWords.length}</strong>
          <h3>Новые слова</h3>
          <p>Слова, которые только предстоит освоить</p>
        </article>

        <article className="progress-stat-card stat-hard">
          <span className="stat-decoration">❀</span>
          <strong>{hardWords.length}</strong>
          <h3>Сложные слова</h3>
          <p>Слова, которым нужно уделить больше внимания</p>
        </article>

        <article className="progress-stat-card stat-learned">
          <span className="stat-decoration">❁</span>
          <strong>{learnedWords.length}</strong>
          <h3>Выученные слова</h3>
          <p>Слова, которые уже удалось запомнить</p>
        </article>
      </section>

      <section className="progress-distribution">
        <h2>Распределение слов</h2>
        <p className="progress-section-description">
          Посмотри, как распределён твой словарный запас.
        </p>

        {[
          {
            label: 'Новые слова',
            count: newWords.length,
            percentage: newPercentage,
            className: 'distribution-new'
          },
          {
            label: 'Сложные слова',
            count: hardWords.length,
            percentage: hardPercentage,
            className: 'distribution-hard'
          },
          {
            label: 'Выученные слова',
            count: learnedWords.length,
            percentage: learnedChartPercentage,
            className: 'distribution-learned'
          }
        ].map((item) => (
          <div className="distribution-row" key={item.className}>
            <div className="distribution-label">
              <span>{item.label}</span>
              <strong>{item.count}</strong>
            </div>

            <div className="distribution-track">
              <div
                className={`distribution-fill ${item.className}`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </section>

      <section className="progress-word-list">
        <div className="progress-table-heading">
          <div>
            <h2>Мой словарь</h2>
            <p className="progress-section-description">
              Все слова и их текущий статус.
            </p>
          </div>
          <span className="progress-table-count">{totalWords} слов</span>
        </div>

        <form className="progress-add-form" onSubmit={handleAddWord}>
          <h3>Добавить новое слово</h3>

          <label>
            Слово на английском
            <input
              type="text"
              value={word}
              onChange={(event) => setWord(event.target.value)}
              placeholder="Например, apple"
              required
            />
          </label>

          <label>
            Перевод
            <input
              type="text"
              value={translation}
              onChange={(event) => setTranslation(event.target.value)}
              placeholder="Например, яблоко"
              required
            />
          </label>

          <label>
            Пример предложения на английском
            <textarea
              value={context}
              onChange={(event) => setContext(event.target.value)}
              placeholder="I eat an apple every day."
              required
            />
          </label>

          <label>
            Перевод примера
            <textarea
              value={contextTranslation}
              onChange={(event) =>
                setContextTranslation(event.target.value)
              }
              placeholder="Я ем яблоко каждый день."
              required
            />
          </label>

          <button type="submit" className="progress-add-button">
            Добавить в словарь
          </button>
        </form>

        {editingWordId && (
          <form
            className="progress-add-form"
            onSubmit={handleSaveEditing}
          >
            <h3>Редактировать слово</h3>

            <label>
              Слово на английском
              <input
                type="text"
                value={editWord}
                onChange={(event) => setEditWord(event.target.value)}
                required
              />
            </label>

            <label>
              Перевод
              <input
                type="text"
                value={editTranslation}
                onChange={(event) => setEditTranslation(event.target.value)}
                required
              />
            </label>

            <label>
              Пример предложения на английском
              <textarea
                value={editContext}
                onChange={(event) => setEditContext(event.target.value)}
                required
              />
            </label>

            <label>
              Перевод примера
              <textarea
                value={editContextTranslation}
                onChange={(event) =>
                  setEditContextTranslation(event.target.value)
                }
                required
              />
            </label>

            <button type="submit" className="progress-add-button">
              Сохранить изменения
            </button>

            <button
              type="button"
              className="progress-edit-cancel"
              onClick={handleCancelEditing}
            >
              Отмена
            </button>
          </form>
        )}

        {words.length === 0 ? (
          <div className="progress-empty">
            <span>❀</span>
            <h3>Твой словарь пока пуст</h3>
            <p>Добавь первые слова, чтобы здесь появился прогресс.</p>
          </div>
        ) : (
          <div className="progress-table-wrapper">
            <table className="progress-table">
              <thead>
                <tr>
                  <th>Слово</th>
                  <th>Перевод</th>
                  <th>Статус</th>
                  <th>Повторение</th>
                  <th>Действия</th>
                </tr>
              </thead>

              <tbody>
                {words.map((word) => (
                  <tr key={word.id}>
                    <td className="table-word">{word.word}</td>
                    <td>{word.translation}</td>
                    <td>
                      <span className={`word-status status-${word.level}`}>
                        {word.level === 'new'
                          ? 'Новое'
                          : word.level === 'hard'
                            ? 'Сложное'
                            : 'Выучено'}
                      </span>
                    </td>
                    <td>{formatDate(word.nextReview)}</td>
                    <td>
                      <button
                        type="button"
                        className="progress-edit-button"
                        onClick={() => handleStartEditing(word)}
                      >
                        Редактировать
                      </button>

                      <button
                        type="button"
                        className="progress-delete-button"
                        onClick={() => handleDeleteWord(word.id)}
                      >
                        Удалить
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  )
}
