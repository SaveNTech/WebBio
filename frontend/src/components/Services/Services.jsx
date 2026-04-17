import { Globe, Smartphone, Bot, Terminal } from 'lucide-react'
import './services.css'

const services = [
  {
    icon: Globe,
    title: 'Сайты',
    description:
      'Лендинги, корпоративные сайты, портфолио. Быстрые, адаптивные и оптимизированные под поисковики.',
  },
  {
    icon: Smartphone,
    title: 'Мини-приложения',
    description:
      'Небольшие веб-приложения под конкретную задачу: калькуляторы, дашборды, внутренние инструменты.',
  },
  {
    icon: Bot,
    title: 'Telegram-боты',
    description:
      'Боты для бизнеса, уведомлений, опросов, приёма заявок или автоматизации работы команды.',
  },
  {
    icon: Terminal,
    title: 'Скрипты и автоматизация',
    description:
      'Python-скрипты для парсинга, обработки данных, интеграций с API и автоматизации рутинных задач.',
  },
]

export default function Services() {
  return (
    <section id="services" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-medium tracking-widest text-indigo-400 uppercase">
            Чем могу помочь
          </p>
          <h2 className="text-4xl font-extrabold sm:text-5xl">Услуги</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {services.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="card-hover rounded-2xl border border-white/5 bg-white/[0.03] p-8"
            >
              <div className="mb-5 inline-flex rounded-xl bg-indigo-500/10 p-3">
                <Icon size={24} className="text-indigo-400" />
              </div>
              <h3 className="mb-3 text-xl font-bold">{title}</h3>
              <p className="text-gray-400 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
