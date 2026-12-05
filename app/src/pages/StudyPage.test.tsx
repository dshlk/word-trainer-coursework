
import { describe, test, expect, beforeEach } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

import { StudyPage } from './StudyPage'

describe('StudyPage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  test('отображает первое слово для изучения', () => {
    render(
      <MemoryRouter>
        <StudyPage />
      </MemoryRouter>
    )

    expect(screen.getByText('apple')).toBeTruthy()
    expect(screen.getByText('I eat an apple every day.')).toBeTruthy()
    expect(screen.getByText('Осталось карточек: 3')).toBeTruthy()
  })

  test('переворачивает карточку и показывает перевод', () => {
    render(
      <MemoryRouter>
        <StudyPage />
      </MemoryRouter>
    )

    fireEvent.click(screen.getByRole('button', {
      name: /apple/i
    }))

    expect(screen.getByText('яблоко')).toBeTruthy()
    expect(screen.getByText('Я ем яблоко каждый день.')).toBeTruthy()
  })

  test('сбрасывает переворот карточки при переходе к следующему слову', () => {
    render(
      <MemoryRouter>
        <StudyPage />
      </MemoryRouter>
    )

    // Переворачиваем первую карточку
    fireEvent.click(screen.getByRole('button', {
      name: /apple/i
    }))

    // Убеждаемся, что перевод появился
    expect(screen.getByText('яблоко')).toBeTruthy()

    // Переходим к следующему слову
    fireEvent.click(screen.getByRole('button', {
      name: 'Выучил'
    }))

    // Следующая карточка должна открыться лицевой стороной
    expect(screen.getByText('book')).toBeTruthy()
    expect(screen.getByText('I read an interesting book.')).toBeTruthy()

    // Перевод предыдущей карточки больше не отображается
    expect(screen.queryByText('яблоко')).toBeNull()
    expect(screen.queryByText('Я ем яблоко каждый день.')).toBeNull()
  })

  test('переходит к следующему слову после нажатия «Выучил»', () => {
    render(
      <MemoryRouter>
        <StudyPage />
      </MemoryRouter>
    )

    fireEvent.click(screen.getByRole('button', {
      name: 'Выучил'
    }))

    expect(screen.getByText('book')).toBeTruthy()
    expect(screen.getByText('Осталось карточек: 2')).toBeTruthy()
  })

  test('возвращает сложное слово в очередь повторения', () => {
    render(
      <MemoryRouter>
        <StudyPage />
      </MemoryRouter>
    )

    fireEvent.click(screen.getByRole('button', {
      name: 'Трудно'
    }))

    expect(screen.getByText('book')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', {
      name: 'Выучил'
    }))

    fireEvent.click(screen.getByRole('button', {
      name: 'Выучил'
    }))

    expect(screen.getByText('apple')).toBeTruthy()
  })

  test('показывает сообщение об окончании обучения и ссылку на главную', () => {
    render(
      <MemoryRouter>
        <StudyPage />
      </MemoryRouter>
    )

    fireEvent.click(screen.getByRole('button', {
      name: 'Выучил'
    }))

    fireEvent.click(screen.getByRole('button', {
      name: 'Выучил'
    }))

    fireEvent.click(screen.getByRole('button', {
      name: 'Выучил'
    }))

    expect(screen.getByText('Вы повторили все слова!')).toBeTruthy()
    expect(screen.getByRole('link', {
      name: 'Вернуться на главную'
    })).toBeTruthy()
  })

  test('сохраняет результат обучения в localStorage', () => {
    render(
      <MemoryRouter>
        <StudyPage />
      </MemoryRouter>
    )

    fireEvent.click(screen.getByRole('button', {
      name: 'Выучил'
    }))

    const savedWords = JSON.parse(
      localStorage.getItem('word-trainer-words') || '[]'
    )

    expect(savedWords[0].level).toBe('learned')
  })
})
