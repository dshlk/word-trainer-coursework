
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { AuthPage } from './AuthPage'
import { loginUser, registerUser } from '../models/auth'
import type { User } from '../models/auth'

jest.mock('../models/auth', () => ({
  loginUser: jest.fn(),
  registerUser: jest.fn(),
}))

const mockedLoginUser = jest.mocked(loginUser)
const mockedRegisterUser = jest.mocked(registerUser)

const mockUser: User = {
  id: 'user-1',
  name: 'Anna',
  nickname: 'anna',
  email: 'anna@mail.com',
}

const LocationDisplay = () => {
  const location = useLocation()
  return <span data-testid="location">{location.pathname}</span>
}

const renderAuthPage = (onAuthSuccess = jest.fn()) => {
  return {
    onAuthSuccess,
    ...render(
      <MemoryRouter initialEntries={['/auth']}>
        <AuthPage onAuthSuccess={onAuthSuccess} />
        <LocationDisplay />
      </MemoryRouter>
    ),
  }
}

beforeEach(() => {
  jest.clearAllMocks()
})

describe('AuthPage', () => {
  test('отображает форму входа при открытии страницы', () => {
    renderAuthPage()

    expect(screen.getByText('С возвращением!')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('example@mail.com')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Минимум 6 символов')).toBeInTheDocument()
    expect(screen.queryByPlaceholderText('Как тебя зовут?')).not.toBeInTheDocument()
  })

  test('переключается на форму регистрации', () => {
    renderAuthPage()

    fireEvent.click(screen.getByRole('button', { name: 'Регистрация' }))

    expect(screen.getByText('Создать аккаунт')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Как тебя зовут?')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Придумай никнейм')).toBeInTheDocument()
  })

  test('показывает ошибку, если пароль короче 6 символов', async () => {
    renderAuthPage()

    fireEvent.change(screen.getByPlaceholderText('example@mail.com'), {
      target: { value: 'anna@mail.com' },
    })
    fireEvent.change(screen.getByPlaceholderText('Минимум 6 символов'), {
      target: { value: '12345' },
    })

    fireEvent.submit(screen.getByRole('button', { name: 'Войти ✿' }).closest('form')!)

    expect(
      await screen.findByText('Пароль должен содержать не менее 6 символов')
    ).toBeInTheDocument()

    expect(mockedLoginUser).not.toHaveBeenCalled()
  })

  test('показывает ошибку при неудачном входе', async () => {
    mockedLoginUser.mockRejectedValue(new Error('Неверный email или пароль'))

    renderAuthPage()

    fireEvent.change(screen.getByPlaceholderText('example@mail.com'), {
      target: { value: 'anna@mail.com' },
    })
    fireEvent.change(screen.getByPlaceholderText('Минимум 6 символов'), {
      target: { value: 'password123' },
    })

    fireEvent.click(screen.getByRole('button', { name: 'Войти ✿' }))

    expect(
      await screen.findByText('Неверный email или пароль')
    ).toBeInTheDocument()
  })

  test('выполняет вход и вызывает onAuthSuccess', async () => {
    mockedLoginUser.mockResolvedValue(mockUser)

    const { onAuthSuccess } = renderAuthPage()

    fireEvent.change(screen.getByPlaceholderText('example@mail.com'), {
      target: { value: 'anna@mail.com' },
    })
    fireEvent.change(screen.getByPlaceholderText('Минимум 6 символов'), {
      target: { value: 'password123' },
    })

    fireEvent.click(screen.getByRole('button', { name: 'Войти ✿' }))

    await waitFor(() => {
      expect(onAuthSuccess).toHaveBeenCalledWith(mockUser)
      expect(screen.getByTestId('location')).toHaveTextContent('/')
    })
  })

  test('выполняет регистрацию и вызывает onAuthSuccess', async () => {
    mockedRegisterUser.mockResolvedValue(mockUser)

    const { onAuthSuccess } = renderAuthPage()

    fireEvent.click(screen.getByRole('button', { name: 'Регистрация' }))

    fireEvent.change(screen.getByPlaceholderText('Как тебя зовут?'), {
      target: { value: 'Anna' },
    })
    fireEvent.change(screen.getByPlaceholderText('Придумай никнейм'), {
      target: { value: 'anna' },
    })
    fireEvent.change(screen.getByPlaceholderText('example@mail.com'), {
      target: { value: 'anna@mail.com' },
    })
    fireEvent.change(screen.getByPlaceholderText('Минимум 6 символов'), {
      target: { value: 'password123' },
    })

    fireEvent.click(screen.getByRole('button', { name: 'Создать аккаунт ✿' }))

    await waitFor(() => {
      expect(mockedRegisterUser).toHaveBeenCalledWith(
        'Anna',
        'anna',
        'anna@mail.com',
        'password123'
      )
      expect(onAuthSuccess).toHaveBeenCalledWith(mockUser)
      expect(screen.getByTestId('location')).toHaveTextContent('/')
    })
  })
})
