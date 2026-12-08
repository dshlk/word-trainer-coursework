import { NavLink } from 'react-router-dom'

import type { User } from '../models/auth'

interface NavigationProps {
  user: User | null
  onLogout: () => void
}

export const Navigation = ({ user, onLogout }: NavigationProps) => {
  return (
    <header className="site-header">
      <nav className="navigation">
        <NavLink to="/" end className={({ isActive }) =>
          isActive ? 'nav-link active' : 'nav-link'
        }>
          Главная
        </NavLink>

        <NavLink to="/study" className={({ isActive }) =>
          isActive ? 'nav-link active' : 'nav-link'
        }>
          Изучение
        </NavLink>

        <NavLink to="/progress" className={({ isActive }) =>
          isActive ? 'nav-link active' : 'nav-link'
        }>
          Прогресс
        </NavLink>

        <NavLink to="/settings" className={({ isActive }) =>
          isActive ? 'nav-link active' : 'nav-link'
        }>
          Настройки
        </NavLink>

        {user ? (
          <>
            <span className="nav-user">
              {user.nickname}
            </span>
            <button
              type="button"
              className="nav-link nav-logout"
              onClick={onLogout}
            >
              Выйти
            </button>
          </>
        ) : (
          <NavLink to="/auth" className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }>
            Войти
          </NavLink>
        )}
      </nav>
    </header>
  )
}
