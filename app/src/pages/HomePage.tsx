import { Button } from '@my-app/ui-library'
import { Link } from 'react-router-dom'

export const HomePage = () => {
  return (
    <main className="home-page">
      <section className="welcome-section">
        <span className="decorative-label">✿ YOUR LITTLE LANGUAGE GARDEN ✿</span>

        <h1 className="brand-title">WordTrainer</h1>

        <div className="floral-divider">
          ❀ ───────── ❀ ───────── ❀
        </div>

        <h2 className="welcome-title">
          Добро пожаловать в мир новых слов!
        </h2>

        <p className="welcome-description">
          Маленькими шагами к большим знаниям.
          Изучай иностранные слова, повторяй их вовремя
          и наблюдай за своими успехами.
        </p>

        <Link to="/study" className="start-link">
          <Button>Начать обучение ✿</Button>
        </Link>
      </section>

      <section className="home-features">
        <article className="feature-card">
          <span className="feature-decoration">❀</span>
          <h3>Изучай</h3>
          <p>Запоминай новые слова с помощью удобных карточек.</p>
        </article>

        <article className="feature-card">
          <span className="feature-decoration">✿</span>
          <h3>Повторяй</h3>
          <p>Используй систему Лейтнера для интервального повторения.</p>
        </article>

        <article className="feature-card">
          <span className="feature-decoration">❁</span>
          <h3>Развивайся</h3>
          <p>Следи за прогрессом и радуйся каждому достижению.</p>
        </article>
      </section>

      <section className="leitner-note">
        <h2>Немного о системе Лейтнера</h2>
        <p>
          Слова распределяются по группам в зависимости от того,
          насколько хорошо ты их помнишь. Чем увереннее ты
          отвечаешь, тем реже встречается карточка.
          А слова, которые пока вызывают трудности, повторяются чаще.
        </p>
      </section>
    </main>
  )
}
