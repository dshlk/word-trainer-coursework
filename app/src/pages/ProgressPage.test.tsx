
import { render, screen, fireEvent, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

import { ProgressPage } from './ProgressPage'
import { loadWords, saveWords } from '../models/storage'
import type { Word } from '../models/Word'

jest.mock('../models/storage', () => ({
  loadWords: jest.fn(),
  saveWords: jest.fn(),
}))

const mockedLoadWords = jest.mocked(loadWords)
const mockedSaveWords = jest.mocked(saveWords)

const testWords: Word[] = [
  {
    id: 'word-1',
    word: 'apple',
    translation: 'яблоко',
    context: 'I eat an apple.',
    contextTranslation: 'Я ем яблоко.',
    level: 'new',
    nextReview: new Date(2026, 0, 10).getTime(),
  },
  {
    id: 'word-2',
    word: 'difficult',
    translation: 'сложный',
    context: 'This task is difficult.',
    contextTranslation: 'Это задание сложное.',
    level: 'hard',
    nextReview: new Date(2026, 0, 11).getTime(),
  },
  {
    id: 'word-3',
    word: 'beautiful',
    translation: 'красивый',
    context: 'It is a beautiful day.',
    contextTranslation: 'Это прекрасный день.',
    level: 'learned',
    nextReview: new Date(2026, 0, 12).getTime(),
  },
]

const renderPage = (userId = 'user-1') =>
  render(
    <MemoryRouter>
      <ProgressPage userId={userId} />
    </MemoryRouter>
  )

describe('ProgressPage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockedLoadWords.mockReturnValue(testWords)
  })

  test('предлагает войти в аккаунт, если пользователь не авторизован', () => {
    render(
      <MemoryRouter>
        <ProgressPage />
      </MemoryRouter>
    )

    expect(
      screen.getByRole('heading', { name: 'Твой прогресс' })
    ).toBeInTheDocument()

    expect(
      screen.getByText('Войди в аккаунт, чтобы увидеть личную статистику.')
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', { name: 'Войти или зарегистрироваться' })
    ).toHaveAttribute('href', '/auth')

    expect(mockedLoadWords).not.toHaveBeenCalled()
  })

  test('загружает слова пользователя из хранилища', () => {
    renderPage()

    expect(mockedLoadWords).toHaveBeenCalledWith(
      expect.any(Array),
      'user-1'
    )

    expect(screen.getByText('apple')).toBeInTheDocument()
    expect(screen.getByText('difficult')).toBeInTheDocument()
    expect(screen.getByText('beautiful')).toBeInTheDocument()
  })

  test('отображает правильную статистику словаря', () => {
    renderPage()

    expect(screen.getAllByText('33%')).toHaveLength(2)

    expect(
      screen.getByRole('img', {
        name: 'Всего слов: 3. Новых: 1. Сложных: 1. Выученных: 1.',
      })
    ).toBeInTheDocument()

    expect(screen.getByText('Всего слов в словаре:')).toBeInTheDocument()
    expect(screen.getByText('3 слов')).toBeInTheDocument()
  })

  test('показывает сообщение, если словарь пуст', () => {
    mockedLoadWords.mockReturnValue([])

    renderPage()

    expect(
      screen.getByText('Твой словарь пока пуст')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Добавь первые слова, чтобы здесь появился прогресс.')
    ).toBeInTheDocument()

    expect(screen.getAllByText('0%')).toHaveLength(2)
  })

  test('добавляет новое слово и сохраняет обновлённый словарь', () => {
    const newWordId = '550e8400-e29b-41d4-a716-446655440004'

    const randomUUID = jest
      .spyOn(crypto, 'randomUUID')
      .mockReturnValue(newWordId)

    const now = jest.spyOn(Date, 'now').mockReturnValue(123456789)

    renderPage()

    fireEvent.change(
      screen.getByPlaceholderText('Например, apple'),
      { target: { value: '  orange  ' } }
    )

    fireEvent.change(
      screen.getByPlaceholderText('Например, яблоко'),
      { target: { value: '  апельсин  ' } }
    )

    fireEvent.change(
      screen.getByPlaceholderText('I eat an apple every day.'),
      { target: { value: '  I like oranges.  ' } }
    )

    fireEvent.change(
      screen.getByPlaceholderText('Я ем яблоко каждый день.'),
      { target: { value: '  Я люблю апельсины.  ' } }
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Добавить в словарь' })
    )

    expect(randomUUID).toHaveBeenCalled()

    expect(mockedSaveWords).toHaveBeenCalledWith(
      [
        ...testWords,
        {
          id: newWordId,
          word: 'orange',
          translation: 'апельсин',
          context: 'I like oranges.',
          contextTranslation: 'Я люблю апельсины.',
          level: 'new',
          nextReview: 123456789,
        },
      ],
      'user-1'
    )

    expect(screen.getByText('orange')).toBeInTheDocument()

    randomUUID.mockRestore()
    now.mockRestore()
  })

  test('не добавляет слово, если обязательные поля не заполнены', () => {
    renderPage()

    fireEvent.change(
      screen.getByPlaceholderText('Например, apple'),
      { target: { value: 'orange' } }
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Добавить в словарь' })
    )

    expect(mockedSaveWords).not.toHaveBeenCalled()
  })

  test('позволяет редактировать слово и сохраняет изменения', () => {
    renderPage()

    const row = screen.getByText('apple').closest('tr')

    expect(row).not.toBeNull()

    fireEvent.click(
      within(row as HTMLElement).getByRole('button', {
        name: 'Редактировать',
      })
    )

    expect(
      screen.getByRole('heading', { name: 'Редактировать слово' })
    ).toBeInTheDocument()

    const editForm = screen
      .getByRole('heading', { name: 'Редактировать слово' })
      .closest('form')

    expect(editForm).not.toBeNull()

    const inputs = within(editForm as HTMLElement).getAllByRole('textbox')

    fireEvent.change(inputs[0], {
      target: { value: '  pear  ' },
    })

    fireEvent.change(inputs[1], {
      target: { value: '  груша  ' },
    })

    fireEvent.change(inputs[2], {
      target: { value: '  I eat a pear.  ' },
    })

    fireEvent.change(inputs[3], {
      target: { value: '  Я ем грушу.  ' },
    })

    fireEvent.click(
      within(editForm as HTMLElement).getByRole('button', {
        name: 'Сохранить изменения',
      })
    )

    expect(mockedSaveWords).toHaveBeenCalledWith(
      [
        {
          ...testWords[0],
          word: 'pear',
          translation: 'груша',
          context: 'I eat a pear.',
          contextTranslation: 'Я ем грушу.',
        },
        testWords[1],
        testWords[2],
      ],
      'user-1'
    )

    expect(screen.getByText('pear')).toBeInTheDocument()

    expect(
      screen.queryByRole('heading', { name: 'Редактировать слово' })
    ).not.toBeInTheDocument()
  })

  test('отменяет редактирование слова', () => {
    renderPage()

    const row = screen.getByText('apple').closest('tr')

    fireEvent.click(
      within(row as HTMLElement).getByRole('button', {
        name: 'Редактировать',
      })
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Отмена' })
    )

    expect(
      screen.queryByRole('heading', { name: 'Редактировать слово' })
    ).not.toBeInTheDocument()

    expect(mockedSaveWords).not.toHaveBeenCalled()
  })

  test('удаляет слово после подтверждения', () => {
    jest.spyOn(window, 'confirm').mockReturnValue(true)

    renderPage()

    const row = screen.getByText('apple').closest('tr')

    fireEvent.click(
      within(row as HTMLElement).getByRole('button', {
        name: 'Удалить',
      })
    )

    expect(window.confirm).toHaveBeenCalled()

    expect(mockedSaveWords).toHaveBeenCalledWith(
      [testWords[1], testWords[2]],
      'user-1'
    )

    expect(screen.queryByText('apple')).not.toBeInTheDocument()
  })

  test('не удаляет слово, если пользователь отменил подтверждение', () => {
    jest.spyOn(window, 'confirm').mockReturnValue(false)

    renderPage()

    const row = screen.getByText('apple').closest('tr')

    fireEvent.click(
      within(row as HTMLElement).getByRole('button', {
        name: 'Удалить',
      })
    )

    expect(window.confirm).toHaveBeenCalled()

    expect(mockedSaveWords).not.toHaveBeenCalled()
    expect(screen.getByText('apple')).toBeInTheDocument()
  })
})
