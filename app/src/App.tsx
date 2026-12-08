import { useState } from 'react'

import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { Navigation } from './components/Navigation'
import { getCurrentUser, logoutUser } from './models/auth'
import { AuthPage } from './pages/AuthPage'
import { HomePage } from './pages/HomePage'
import { ProgressPage } from './pages/ProgressPage'
import { SettingsPage } from './pages/SettingsPage'
import { StudyPage } from './pages/StudyPage'

import type { User } from './models/auth'

function App() {
  const [user, setUser] = useState<User | null>(() => getCurrentUser())

  const handleLogout = () => {
    logoutUser()
    setUser(null)
  }

  return (
    <BrowserRouter>
      <Navigation user={user} onLogout={handleLogout} />

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/study"
          element={
            <StudyPage
              key={user?.id ?? 'guest'}
              userId={user?.id}
            />
          }
        />

        <Route
          path="/progress"
          element={
            <ProgressPage
              key={user?.id ?? 'guest'}
              userId={user?.id}
            />
          }
        />

        <Route
          path="/settings"
          element={
            <SettingsPage
              key={user?.id ?? 'guest'}
              userId={user?.id}
            />
          }
        />

        <Route
          path="/auth"
          element={<AuthPage onAuthSuccess={setUser} />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
