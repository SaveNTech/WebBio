import './footer.css'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-8 text-center text-sm text-gray-600">
      <p>© {new Date().getFullYear()} Андрей. Все права защищены.</p>
    </footer>
  )
}
