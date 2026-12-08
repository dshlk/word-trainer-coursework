import { describe, test, expect, beforeEach } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

import { StudyPage } from './StudyPage'

const TEST_USER_ID = 'test-user'

const renderStudyPage = () => {
  return render(
    <MemoryRouter>
      <StudyPage userId={TEST_USER_ID} />
    </MemoryRouter>
  )
}

describe('StudyPage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  test('отображает первое слово для изучения', () => {
    renderStudyPage()

    expect(screen.getByText('apple')).toBeTruthy()
    expect(screen.getByText('I eat an apple every day.')).toBeTruthy()
    expect(screen.getByText('Осталось: 3')).toBeTruthy()
  })

  test('переворачивает карточку и показывает перевод', () => {
    renderStudyPage()

    fireEvent.click(screen.getByRole('button', {
      name: 'Показано слово. Нажмите, чтобы увидеть перевод'
    }))

    expect(screen.getByText('яблоко')).toBeTruthy()
    expect(screen.getByText('Я ем яблоко каждый день.')).toBeTruthy()
  })

  test('сбрасывает переворот карточки при переходе к следующему слову', () => {
    renderStudyPage()

    fireEvent.click(screen.getByRole('button', {
      name: 'Показано слово. Нажмите, чтобы увидеть перевод'
    }))

    expect(screen.getByText('яблоко')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', {
      name: 'Я запомнил!'
    }))

    expect(screen.getByText('book')).toBeTruthy()
    expect(screen.getByText('I read an interesting book.')).toBeTruthy()

    expect(screen.queryByText('яблоко')).toBeNull()
    expect(screen.queryByText('Я ем яблоко каждый день.')).toBeNull()
  })

  test('переходит к следующему слову после нажатия «Я запомнил!»', () => {
    renderStudyPage()

    fireEvent.click(screen.getByRole('button', {
      name: 'Я запомнил!'
    }))

    expect(screen.getByText('book')).toBeTruthy()
    expect(screen.getByText('Осталось: 2')).toBeTruthy()
  })

  test('возвращает сложное слово в очередь повторения', () => {
    renderStudyPage()

    fireEvent.click(screen.getByRole('button', {
      name: 'Нужно повторить'
    }))

    expect(screen.getByText('book')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', {
      name: 'Я запомнил!'
    }))

    fireEvent.click(screen.getByRole('button', {
      name: 'Я запомнил!'
    }))

    expect(screen.getByText('apple')).toBeTruthy()
  })

  test('показывает сообщение об окончании обучения и ссылку на главную', () => {
    renderStudyPage()

    fireEvent.click(screen.getByRole('button', {
      name: 'Я запомнил!'
    }))

    fireEvent.click(screen.getByRole('button', {
      name: 'Я запомнил!'
    }))

    fireEvent.click(screen.getByRole('button', {
      name: 'Я запомнил!'
    }))

    expect(screen.getByText('Ты большой молодец!')).toBeTruthy()

    expect(screen.getByRole('link', {
      name: 'Вернуться на главную'
    })).toBeTruthy()
  })

  test('сохраняет результат обучения в localStorage', () => {
    renderStudyPage()

    fireEvent.click(screen.getByRole('button', {
      name: 'Я запомнил!'
    }))

    const savedWords = JSON.parse(
      localStorage.getItem(`word-trainer-words-${TEST_USER_ID}`) || '[]'
    )

    expect(savedWords[0].level).toBe('learned')
  })
})
