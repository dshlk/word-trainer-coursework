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
    setIsFlipped(!isFlipped)
  }

  return (
    <button
      type="button"
      onClick={handleFlip}
      style={{
        width: '100%',
        maxWidth: '500px',
        minHeight: '220px',
        padding: '30px',
        border: '2px solid #c71585',
        borderRadius: '12px',
        backgroundColor: '#fff',
        color: '#222',
        cursor: 'pointer',
        textAlign: 'center',
        fontSize: '16px'
      }}
    >
      {isFlipped ? (
        <>
          <h2 style={{ color: '#222', fontSize: '32px' }}>
            {translation}
          </h2>
          <p style={{ color: '#444', fontSize: '18px' }}>
            {contextTranslation}
          </p>
          <small>Нажми, чтобы вернуться к слову</small>
        </>
      ) : (
        <>
          <h2 style={{ color: '#222', fontSize: '32px' }}>
            {word}
          </h2>
          <p style={{ color: '#444', fontSize: '18px' }}>
            {context}
          </p>
          <small>Нажми, чтобы увидеть перевод</small>
        </>
      )}
    </button>
  )
}
