
import {
  registerUser,
  loginUser,
  getCurrentUser,
  logoutUser,
} from './auth'

const mockDigest = jest.fn(
  async (_algorithm: AlgorithmIdentifier, data: BufferSource) => {
    const bytes = new Uint8Array(data as ArrayBuffer)
    const sum = bytes.reduce((total, byte) => total + byte, 0)

    return new Uint8Array(32).fill(sum % 256).buffer
  }
)

const mockRandomUUID = jest.fn()

beforeAll(() => {
  Object.defineProperty(globalThis, 'crypto', {
    configurable: true,
    value: {
      subtle: { digest: mockDigest },
      randomUUID: mockRandomUUID,
    },
  })
})

beforeEach(() => {
  localStorage.clear()
  mockDigest.mockClear()
  mockRandomUUID.mockReset()
})

describe('auth', () => {
  test('регистрирует нового пользователя', async () => {
    mockRandomUUID
      .mockReturnValueOnce('salt-1')
      .mockReturnValueOnce('user-1')

    const user = await registerUser(
      ' Anna ',
      ' anna123 ',
      'ANNA@MAIL.COM',
      'password123'
    )

    expect(user).toEqual({
      id: 'user-1',
      name: 'Anna',
      nickname: 'anna123',
      email: 'anna@mail.com',
    })

    expect(getCurrentUser()).toEqual(user)
  })

  test('не позволяет зарегистрировать повторный email', async () => {
    mockRandomUUID
      .mockReturnValueOnce('salt-1')
      .mockReturnValueOnce('user-1')

    await registerUser('Anna', 'anna', 'anna@mail.com', 'password123')

    await expect(
      registerUser('Maria', 'maria', 'ANNA@MAIL.COM', 'password456')
    ).rejects.toThrow('Пользователь с таким email уже существует')
  })

  test('выполняет вход с правильным паролем', async () => {
    mockRandomUUID
      .mockReturnValueOnce('salt-1')
      .mockReturnValueOnce('user-1')

    await registerUser('Anna', 'anna', 'anna@mail.com', 'password123')

    const user = await loginUser(' ANNA@MAIL.COM ', 'password123')

    expect(user.email).toBe('anna@mail.com')
    expect(getCurrentUser()).toEqual(user)
  })

  test('отклоняет вход с неправильным паролем', async () => {
    mockRandomUUID
      .mockReturnValueOnce('salt-1')
      .mockReturnValueOnce('user-1')

    await registerUser('Anna', 'anna', 'anna@mail.com', 'password123')

    await expect(
      loginUser('anna@mail.com', 'wrongpass')
    ).rejects.toThrow('Неверный email или пароль')
  })

  test('отклоняет вход с неизвестным email', async () => {
    await expect(
      loginUser('unknown@mail.com', 'password123')
    ).rejects.toThrow('Неверный email или пароль')
  })

  test('возвращает null, если пользователь не авторизован', () => {
    expect(getCurrentUser()).toBeNull()
  })

  test('выполняет выход из аккаунта', async () => {
    mockRandomUUID
      .mockReturnValueOnce('salt-1')
      .mockReturnValueOnce('user-1')

    await registerUser('Anna', 'anna', 'anna@mail.com', 'password123')

    logoutUser()

    expect(getCurrentUser()).toBeNull()
  })
})
