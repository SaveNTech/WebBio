import { ArrowDown } from 'lucide-react'
import './hero.css'

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/10 blur-3xl" />
        <div className="absolute left-2/3 top-2/3 h-64 w-64 rounded-full bg-violet-600/10 blur-3xl" />
      </div>

      <div className="max-w-3xl">
        <p className="mb-4 text-sm font-medium tracking-widest text-indigo-400 uppercase">
          Разработчик
        </p>
        <h1 className="mb-6 text-5xl font-extrabold leading-tight sm:text-6xl md:text-7xl">
          Привет, я{' '}
          <span className="gradient-text">Андрей</span>
        </h1>
        <p className="mx-auto mb-10 max-w-xl text-lg text-gray-400 leading-relaxed">
          Разрабатываю сайты, мини-приложения, Telegram-ботов и автоматизирую рутину скриптами.
          Помогу воплотить вашу идею в работающий продукт.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 px-8 py-3 font-semibold text-white transition-opacity hover:opacity-90"
          >
            Написать мне
          </a>
          <a
            href="#services"
            className="rounded-full border border-white/10 px-8 py-3 font-semibold text-gray-300 transition-colors hover:border-white/30 hover:text-white"
          >
            Что я делаю
          </a>
        </div>
      </div>

      <a
        href="#services"
        className="absolute bottom-10 animate-bounce text-gray-600 transition-colors hover:text-gray-400"
        aria-label="Прокрутить вниз"
      >
        <ArrowDown size={24} />
      </a>
    </section>
  )
}
