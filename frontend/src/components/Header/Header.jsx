import './header.css'

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <span className="text-lg font-bold gradient-text">Андрей</span>
        <nav className="flex gap-6 text-sm text-gray-400">
          <a href="#services" className="transition-colors hover:text-white">Услуги</a>
          <a href="#portfolio" className="transition-colors hover:text-white">Портфолио</a>
          <a href="#stack" className="transition-colors hover:text-white">Стек</a>
          <a href="#contact" className="transition-colors hover:text-white">Контакт</a>
        </nav>
      </div>
    </header>
  )
}
