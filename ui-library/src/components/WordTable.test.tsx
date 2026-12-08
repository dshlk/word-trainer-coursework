import { describe, test, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'

import { WordTable } from './WordTable'

const testWords = [
  {
    id: '1',
    word: 'apple',
    translation: 'яблоко',
    level: 'new' as const,
    nextReview: new Date('2026-12-03T00:00:00').getTime()
  },
  {
    id: '2',
    word: 'book',
    translation: 'книга',
    level: 'learned' as const,
    nextReview: new Date('2026-12-05T00:00:00').getTime()
  }
]

describe('WordTable', () => {
  test('отображает слова и переводы', () => {
    render(<WordTable words={testWords} />)

    expect(screen.getByText('apple')).toBeTruthy()
    expect(screen.getByText('яблоко')).toBeTruthy()
    expect(screen.getByText('book')).toBeTruthy()
    expect(screen.getByText('книга')).toBeTruthy()
  })

  test('отображает статусы слов', () => {
    render(<WordTable words={testWords} />)

    expect(screen.getByText('Новое')).toBeTruthy()
    expect(screen.getByText('Выучено')).toBeTruthy()
  })

  test('отображает заголовки таблицы', () => {
    render(<WordTable words={testWords} />)

    expect(screen.getByText('Слово')).toBeTruthy()
    expect(screen.getByText('Перевод')).toBeTruthy()
    expect(screen.getByText('Статус')).toBeTruthy()
    expect(screen.getByText('Следующее повторение')).toBeTruthy()
  })

  test('показывает сообщение, если список слов пуст', () => {
    render(<WordTable words={[]} />)

    expect(
      screen.getByText('Пока нет слов для отображения.')
    ).toBeTruthy()
  })
})
