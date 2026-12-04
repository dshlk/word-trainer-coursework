import React from 'react'

export interface WordTableItem {
  id: string
  word: string
  translation: string
  level: 'new' | 'hard' | 'learned'
  nextReview: number
}

interface WordTableProps {
  words: WordTableItem[]
}

const levelLabels = {
  new: 'Новое',
  hard: 'Сложное',
  learned: 'Выучено'
}

export const WordTable: React.FC<WordTableProps> = ({ words }) => {
  if (words.length === 0) {
    return <p>Пока нет слов для отображения.</p>
  }

  return (
    <div style={{ overflowX: 'auto', marginTop: '25px' }}>
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          textAlign: 'left'
        }}
      >
        <thead>
          <tr>
            <th style={{ padding: '12px', borderBottom: '2px solid #c71585' }}>
              Слово
            </th>
            <th style={{ padding: '12px', borderBottom: '2px solid #c71585' }}>
              Перевод
            </th>
            <th style={{ padding: '12px', borderBottom: '2px solid #c71585' }}>
              Статус
            </th>
            <th style={{ padding: '12px', borderBottom: '2px solid #c71585' }}>
              Следующее повторение
            </th>
          </tr>
        </thead>

        <tbody>
          {words.map((word) => (
            <tr key={word.id}>
              <td style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>
                {word.word}
              </td>
              <td style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>
                {word.translation}
              </td>
              <td style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>
                {levelLabels[word.level]}
              </td>
              <td style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>
                {new Date(word.nextReview).toLocaleDateString('ru-RU')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
