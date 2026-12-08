import { resetUserProgress } from '../models/storage'

interface SettingsPageProps {
  userId?: string
}

export const SettingsPage = ({ userId }: SettingsPageProps) => {
  const handleReset = () => {
    if (!userId) {
      window.alert('Сначала войди в аккаунт.')

      return
    }

    const confirmed = window.confirm(
      'Вы действительно хотите сбросить прогресс этого аккаунта? Все слова и переводы сохранятся, но статусы вернутся к начальным.'
    )

    if (confirmed) {
      resetUserProgress(userId)
      window.location.reload()
    }
  }

  return (
    <main className="settings-page">
      <header className="settings-header">
        <p className="settings-eyebrow">A LITTLE GUIDE FOR YOU</p>
        <h1>Настройки</h1>
        <p>
          Всё, что нужно знать для комфортного изучения новых слов.
        </p>
      </header>

      <section className="settings-intro">
        <span className="settings-flower">❀</span>
        <h2>Добро пожаловать в WordTrainer!</h2>
        <p>
          Это твоё маленькое пространство для изучения иностранных слов.
          Занимайся в удобном темпе, регулярно повторяй материал
          и постепенно пополняй свой словарный запас.
        </p>
      </section>

      <section className="settings-section">
        <h2>Как пользоваться тренажёром?</h2>

        <div className="settings-guide-grid">
          <article className="settings-guide-card">
            <span className="guide-number">01</span>
            <span className="guide-icon">✿</span>
            <h3>Открой карточку</h3>
            <p>
              В разделе «Изучение» появится английское слово
              и пример его использования в предложении.
            </p>
          </article>

          <article className="settings-guide-card">
            <span className="guide-number">02</span>
            <span className="guide-icon">❀</span>
            <h3>Посмотри перевод</h3>
            <p>
              Нажми на карточку, чтобы увидеть перевод
              слова и примера предложения.
            </p>
          </article>

          <article className="settings-guide-card">
            <span className="guide-number">03</span>
            <span className="guide-icon">❁</span>
            <h3>Оцени свои знания</h3>
            <p>
              Выбери «Трудно», если слово пока сложно запомнить,
              или «Выучил», если уверенно его знаешь.
            </p>
          </article>
        </div>
      </section>

      <section className="settings-section">
        <h2>Система интервального повторения</h2>
        <p className="settings-section-description">
          WordTrainer использует метод Лейтнера — слова повторяются
          с учётом того, насколько хорошо ты их запоминаешь.
        </p>

        <div className="settings-level-list">
          <article className="settings-level-card level-new">
            <span className="level-decoration">✿</span>
            <div>
              <h3>Новые слова</h3>
              <p>
                Слова, которые ещё только предстоит изучить.
                Они ждут первого повторения.
              </p>
            </div>
            <span className="level-badge">Новое</span>
          </article>

          <article className="settings-level-card level-hard">
            <span className="level-decoration">❀</span>
            <div>
              <h3>Сложные слова</h3>
              <p>
                Слова, которые вызывают затруднения.
                Их стоит повторять внимательнее.
              </p>
            </div>
            <span className="level-badge">Трудно</span>
          </article>

          <article className="settings-level-card level-learned">
            <span className="level-decoration">❁</span>
            <div>
              <h3>Выученные слова</h3>
              <p>
                Слова, которые ты успешно запомнила.
                Они учитываются в общем прогрессе.
              </p>
            </div>
            <span className="level-badge">Выучено</span>
          </article>
        </div>
      </section>

      <section className="settings-reset">
        <div className="settings-reset-icon">↻</div>
        <div className="settings-reset-content">
          <h2>Сброс прогресса</h2>
          <p>
            Можно начать обучение заново: все слова, переводы
            и примеры останутся в словаре, а статусы повторения
            вернутся к начальному состоянию.
          </p>
          <p className="settings-reset-warning">
            Внимание: результаты обучения будут сброшены.
          </p>
        </div>

        <button
          type="button"
          className="settings-reset-button"
          onClick={handleReset}
          disabled={!userId}
        >
          Сбросить прогресс
        </button>
      </section>

      <footer className="settings-footer">
        <span>❀</span>
        <p>WordTrainer — учись с удовольствием, шаг за шагом.</p>
        <span>❀</span>
      </footer>
    </main>
  )
}
