import './stack.css'

const stack = [
  { category: 'Backend', items: ['Python', 'FastAPI', 'aiogram', 'SQLAlchemy', 'Pydantic'] },
  { category: 'Frontend', items: ['JavaScript', 'React', 'Vite', 'Tailwind CSS'] },
  { category: 'Базы данных', items: ['PostgreSQL', 'SQLite', 'Redis'] },
  { category: 'Инфраструктура', items: ['Docker', 'Nginx', 'Git', 'Linux'] },
  { category: 'API & Интеграции', items: ['Telegram Bot API', 'REST API', 'WebSocket', 'Cryptobot API'] },
]

export default function Stack() {
  return (
    <section id="stack" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-medium tracking-widest text-indigo-400 uppercase">
            Технологии
          </p>
          <h2 className="text-4xl font-extrabold sm:text-5xl">Стек</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map(({ category, items }) => (
            <div
              key={category}
              className="rounded-2xl border border-white/5 bg-white/[0.03] p-6"
            >
              <h3 className="mb-4 text-sm font-semibold tracking-wide text-gray-500 uppercase">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg bg-white/5 px-3 py-1.5 text-sm font-medium text-gray-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
