
import { render, screen, fireEvent } from '@testing-library/react'
import { SettingsPage } from './SettingsPage'
import { resetUserProgress } from '../models/storage'

jest.mock('../models/storage', () => ({
  resetUserProgress: jest.fn(),
}))

const mockedResetUserProgress = jest.mocked(resetUserProgress)

describe('SettingsPage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  test('отображает основные разделы настроек', () => {
    render(<SettingsPage userId="user-1" />)

    expect(
      screen.getByRole('heading', { name: 'Настройки' })
    ).toBeInTheDocument()

    expect(
      screen.getByText('Как пользоваться тренажёром?')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Система интервального повторения')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Сброс прогресса')
    ).toBeInTheDocument()
  })

  test('блокирует сброс прогресса, если пользователь не авторизован', () => {
    render(<SettingsPage />)

    expect(
      screen.getByRole('button', { name: 'Сбросить прогресс' })
    ).toBeDisabled()

    expect(mockedResetUserProgress).not.toHaveBeenCalled()
  })

  test('не сбрасывает прогресс, если пользователь отменил подтверждение', () => {
    jest.spyOn(window, 'confirm').mockReturnValue(false)

    render(<SettingsPage userId="user-1" />)

    fireEvent.click(
      screen.getByRole('button', { name: 'Сбросить прогресс' })
    )

    expect(window.confirm).toHaveBeenCalled()

    expect(mockedResetUserProgress).not.toHaveBeenCalled()
  })

  test('сбрасывает прогресс после подтверждения', () => {
    jest.spyOn(window, 'confirm').mockReturnValue(true)

    render(<SettingsPage userId="user-1" />)

    fireEvent.click(
      screen.getByRole('button', { name: 'Сбросить прогресс' })
    )

    expect(mockedResetUserProgress).toHaveBeenCalledWith('user-1')
  })
})
