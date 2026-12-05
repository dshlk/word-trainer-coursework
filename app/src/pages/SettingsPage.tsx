import { Button } from '@my-app/ui-library'

export const SettingsPage = () => {
  const handleReset = () => {
    const confirmed = window.confirm(
      'Вы действительно хотите сбросить весь прогресс обучения?'
    )

    if (confirmed) {
      localStorage.removeItem('word-trainer-words')
      window.location.reload()
    }
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', padding: '20px' }}>
      <h1>Настройки</h1>

      <p>Здесь можно управлять прогрессом обучения.</p>

      <div style={{ marginTop: '30px' }}>
        <h2>Сброс прогресса</h2>

        <p>
          Все сохранённые результаты обучения будут удалены.
          После сброса слова снова станут новыми.
        </p>

        <Button variant="secondary" onClick={handleReset}>
          Сбросить прогресс
        </Button>
      </div>
    </div>
  )
}
