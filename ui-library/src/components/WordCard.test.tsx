import { describe, test, expect } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react'

import { WordCard } from './WordCard'

describe('WordCard', () => {
  const props = {
    word: 'apple',
    translation: 'яблоко',
    context: 'I eat an apple.',
    contextTranslation: 'Я ем яблоко.'
  }

  test('отображает английское слово и пример', () => {
    render(<WordCard {...props} />)

    expect(screen.getByText('apple')).toBeTruthy()
    expect(screen.getByText('I eat an apple.')).toBeTruthy()
  })

  test('показывает перевод после нажатия на карточку', () => {
    render(<WordCard {...props} />)

    fireEvent.click(screen.getByRole('button'))

    expect(screen.getByText('яблоко')).toBeTruthy()
    expect(screen.getByText('Я ем яблоко.')).toBeTruthy()
  })

  test('возвращается к английскому слову при повторном нажатии', () => {
    render(<WordCard {...props} />)

    const card = screen.getByRole('button')

    fireEvent.click(card)
    fireEvent.click(card)

    expect(screen.getByText('apple')).toBeTruthy()
    expect(screen.getByText('I eat an apple.')).toBeTruthy()
  })
})