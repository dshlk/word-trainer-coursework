import React, { useState } from 'react'

interface WordCardProps {
  word: string
  translation: string
  context: string
  contextTranslation: string
}

export const WordCard: React.FC<WordCardProps> = ({
  word,
  translation,
  context,
  contextTranslation
}) => {
  const [isFlipped, setIsFlipped] = useState(false)

  const handleFlip = () => {
    setIsFlipped((previousValue) => !previousValue)
  }

  return (
    <button
      type="button"
      onClick={handleFlip}
      className={`word-card ${isFlipped ? 'word-card-flipped' : ''}`}
      aria-label={
        isFlipped
          ? 'Показан перевод. Нажмите, чтобы вернуться к слову'
          : 'Показано слово. Нажмите, чтобы увидеть перевод'
      }
    >
      <span className="word-card-label">
        {isFlipped ? 'ПЕРЕВОД' : 'НОВОЕ СЛОВО'}
      </span>

      <span className="word-card-word">
        {isFlipped ? translation : word}
      </span>

      <span className="word-card-divider">
        ✿ ───────── ❀ ───────── ✿
      </span>

      <span className="word-card-context">
        {isFlipped ? contextTranslation : context}
      </span>

      <span className="word-card-hint">
        {isFlipped
          ? 'Нажми, чтобы вернуться к слову'
          : 'Нажми, чтобы увидеть перевод'}
      </span>
    </button>
  )
}