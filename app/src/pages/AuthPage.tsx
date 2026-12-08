import { useState, type FormEvent } from 'react'

import { useNavigate } from 'react-router-dom'

import { loginUser, registerUser } from '../models/auth'

import type { User } from '../models/auth'

interface AuthPageProps {
  onAuthSuccess: (user: User) => void
}

export const AuthPage = ({ onAuthSuccess }: AuthPageProps) => {
  const [isRegister, setIsRegister] = useState(false)
  const [name, setName] = useState('')
  const [nickname, setNickname] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const navigate = useNavigate()

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    if (password.length < 6) {
      setError('Пароль должен содержать не менее 6 символов')

      return
    }

    if (isRegister && (!name.trim() || !nickname.trim())) {
      setError('Заполни все поля')

      return
    }

    setIsLoading(true)

    try {
      const user = isRegister
        ? await registerUser(name, nickname, email, password)
        : await loginUser(email, password)

      onAuthSuccess(user)
      navigate('/')
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Не удалось выполнить операцию'
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="auth-eyebrow">✿ WORDTRAINER ✿</p>

        <h1>{isRegister ? 'Создать аккаунт' : 'С возвращением!'}</h1>

        <p className="auth-description">
          {isRegister
            ? 'Начни свой путь к новым знаниям вместе с нами.'
            : 'Войди в свой аккаунт и продолжай обучение.'}
        </p>

        <div className="auth-switch">
          <button
            type="button"
            className={!isRegister ? 'auth-tab active' : 'auth-tab'}
            onClick={() => {
              setIsRegister(false)
              setError('')
            }}
          >
            Вход
          </button>

          <button
            type="button"
            className={isRegister ? 'auth-tab active' : 'auth-tab'}
            onClick={() => {
              setIsRegister(true)
              setError('')
            }}
          >
            Регистрация
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {isRegister && (
            <>
              <label>
                Имя
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Как тебя зовут?"
                  required
                />
              </label>

              <label>
                Никнейм
                <input
                  type="text"
                  value={nickname}
                  onChange={(event) => setNickname(event.target.value)}
                  placeholder="Придумай никнейм"
                  required
                />
              </label>
            </>
          )}

          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="example@mail.com"
              required
            />
          </label>

          <label>
            Пароль
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Минимум 6 символов"
              minLength={6}
              required
            />
          </label>

          {error && <p className="auth-error">{error}</p>}

          <button
            type="submit"
            className="auth-submit"
            disabled={isLoading}
          >
            {isLoading
              ? 'Подожди...'
              : isRegister
                ? 'Создать аккаунт ✿'
                : 'Войти ✿'}
          </button>
        </form>

        <p className="auth-footer">
          Маленькими шагами к большим знаниям.
        </p>
      </section>
    </main>
  )
}
