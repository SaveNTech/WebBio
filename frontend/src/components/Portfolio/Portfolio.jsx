import { useState } from 'react'
import { Lock, ExternalLink } from 'lucide-react'
import './portfolio.css'

const projects = [
  // ── Telegram Bots ──────────────────────────────────────────────
  {
    category: 'bot',
    title: 'Taxi Bot',
    description:
      'Telegram-бот для заказа такси: приём заявок от клиентов, мгновенное уведомление свободных водителей, подтверждение поездки и статусы в реальном времени.',
    image: '/images/portfolio/taxi_bot.jpg',
    private: false,
  },
  {
    category: 'bot',
    title: 'Parser Bot + AI Helper',
    description:
      'Бот мониторит доски объявлений по заданным фильтрам и присылает релевантные позиции. Встроенный AI-хелпер отвечает на вопросы прямо в чате.',
    image: '/images/portfolio/parser_bot.jpg',
    private: false,
  },
  {
    category: 'bot',
    title: 'Scooter Rental Bot',
    description:
      'Бот для аренды самокатов: выбор транспорта, бронирование слота, онлайн-оплата и управление парком для администратора.',
    image: '/images/portfolio/scooter_bot.jpg',
    private: false,
  },
  {
    category: 'bot',
    title: 'Dental Shop',
    description:
      'Полноценный Telegram-магазин стоматологических товаров: каталог с фото, корзина, оформление заказа, уведомления и панель управления для владельца.',
    image: '/images/portfolio/dental_shop.jpg',
    private: false,
  },
  {
    category: 'bot',
    title: 'Crypto P2P Bots',
    description:
      'Серия закрытых ботов для автоматизации P2P-сделок: мониторинг ордеров, быстрый отклик, управление лимитами и статистика по сессиям.',
    image: '/images/portfolio/crypto_p2p.jpg',
    private: true,
  },
  // ── Websites ───────────────────────────────────────────────────
  {
    category: 'website',
    title: 'Corporate Landing',
    description:
      'Лендинг для небольшого бизнеса: адаптивная вёрстка, секции услуг, блок отзывов и форма заявки с отправкой на почту.',
    image: '/images/portfolio/website_landing.jpg',
    private: false,
  },
  {
    category: 'website',
    title: 'Portfolio Site',
    description:
      'Персональный сайт-портфолио с динамическим списком проектов, фильтрацией по технологиям и формой обратной связи.',
    image: '/images/portfolio/website_portfolio.jpg',
    private: false,
  },
  // ── Scripts ────────────────────────────────────────────────────
  {
    category: 'script',
    title: 'HFT Cryptobot P2C',
    description:
      'Высокочастотный бот для ловли выгодных ордеров на Cryptobot P2C: мониторинг стакана в реальном времени, мгновенное исполнение сделок.',
    image: '/images/portfolio/hft_cryptobot.jpg',
    private: false,
  },
  {
    category: 'script',
    title: 'Closed HFT Bots',
    description:
      'Закрытые HFT-боты для нескольких бирж и P2P-площадок. Кастомные стратегии, управление рисками и детальное логирование сессий.',
    image: '/images/portfolio/hft_closed.jpg',
    private: true,
  },
  {
    category: 'script',
    title: 'Web Parsers',
    description:
      'Парсеры для сбора данных с различных сайтов: обход пагинации, обработка динамического контента, экспорт в CSV/JSON/базу данных.',
    image: '/images/portfolio/parsers.jpg',
    private: false,
  },
]

const categories = [
  { key: 'all', label: 'Все' },
  { key: 'bot', label: 'Telegram-боты' },
  { key: 'website', label: 'Сайты' },
  { key: 'script', label: 'Скрипты' },
]

const categoryColors = {
  bot: 'bg-indigo-500/10 text-indigo-400',
  website: 'bg-violet-500/10 text-violet-400',
  script: 'bg-emerald-500/10 text-emerald-400',
}

const categoryLabels = {
  bot: 'Telegram-бот',
  website: 'Сайт',
  script: 'Скрипт',
}

function ProjectCard({ project }) {
  const [imgError, setImgError] = useState(false)

  return (
    <div className="card-hover flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-white/[0.03]">
      <div className="relative h-44 w-full bg-white/[0.03]">
        {!imgError ? (
          <img
            src={project.image}
            alt={project.title}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-3xl font-bold text-white/5 select-none">
              {project.title[0]}
            </span>
          </div>
        )}
        {project.private && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-xs text-gray-400 backdrop-blur-sm">
            <Lock size={11} />
            Закрытый
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-2">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${categoryColors[project.category]}`}>
            {categoryLabels[project.category]}
          </span>
        </div>
        <h3 className="mb-2 text-lg font-bold">{project.title}</h3>
        <p className="flex-1 text-sm text-gray-400 leading-relaxed">{project.description}</p>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const [active, setActive] = useState('all')

  const filtered = active === 'all' ? projects : projects.filter((p) => p.category === active)

  return (
    <section id="portfolio" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-medium tracking-widest text-indigo-400 uppercase">
            Примеры работ
          </p>
          <h2 className="text-4xl font-extrabold sm:text-5xl">Портфолио</h2>
        </div>

        {/* Category tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActive(key)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                active === key
                  ? 'bg-indigo-500 text-white'
                  : 'border border-white/10 text-gray-400 hover:border-white/30 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
