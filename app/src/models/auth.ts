export interface User {
  id: string
  name: string
  nickname: string
  email: string
}

interface StoredUser extends User {
  passwordHash: string
  salt: string
}

const USERS_KEY = 'word-trainer-users'
const CURRENT_USER_KEY = 'word-trainer-current-user'

const getUsers = (): StoredUser[] => {
  try {
    const data = localStorage.getItem(USERS_KEY)

    if (!data) {
      return []
    }

    const parsed: unknown = JSON.parse(data)

    return Array.isArray(parsed) ? (parsed as StoredUser[]) : []
  } catch {
    return []
  }
}

const saveUsers = (users: StoredUser[]): void => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

const hashPassword = async (
  password: string,
  salt: string
): Promise<string> => {
  const encoder = new TextEncoder()
  const data = encoder.encode(salt + password)

  const hash = await crypto.subtle.digest('SHA-256', data)

  return Array.from(new Uint8Array(hash))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

export const registerUser = async (
  name: string,
  nickname: string,
  email: string,
  password: string
): Promise<User> => {
  const users = getUsers()
  const normalizedEmail = email.trim().toLowerCase()

  if (users.some((user) => user.email === normalizedEmail)) {
    throw new Error('Пользователь с таким email уже существует')
  }

  const salt = crypto.randomUUID()
  const passwordHash = await hashPassword(password, salt)

  const newUser: StoredUser = {
    id: crypto.randomUUID(),
    name: name.trim(),
    nickname: nickname.trim(),
    email: normalizedEmail,
    passwordHash,
    salt,
  }

  saveUsers([...users, newUser])

  const publicUser: User = {
    id: newUser.id,
    name: newUser.name,
    nickname: newUser.nickname,
    email: newUser.email,
  }

  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(publicUser))

  return publicUser
}

export const loginUser = async (
  email: string,
  password: string
): Promise<User> => {
  const users = getUsers()
  const normalizedEmail = email.trim().toLowerCase()

  const user = users.find(
    (item) => item.email === normalizedEmail
  )

  if (!user) {
    throw new Error('Неверный email или пароль')
  }

  const passwordHash = await hashPassword(password, user.salt)

  if (passwordHash !== user.passwordHash) {
    throw new Error('Неверный email или пароль')
  }

  const publicUser: User = {
    id: user.id,
    name: user.name,
    nickname: user.nickname,
    email: user.email,
  }

  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(publicUser))

  return publicUser
}

export const getCurrentUser = (): User | null => {
  try {
    const data = localStorage.getItem(CURRENT_USER_KEY)

    return data ? (JSON.parse(data) as User) : null
  } catch {
    return null
  }
}

export const logoutUser = (): void => {
  localStorage.removeItem(CURRENT_USER_KEY)
}
