import { useEffect, useRef, useState } from 'react'
import { Send, LogOut } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTelegram } from '../../hooks/useTelegram'
import './contact.css'

export default function Contact() {
  const { user, token, isAuthenticated, login, logout } = useAuth()
  const { isTMA, initData } = useTelegram()
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState(null)
  const widgetRef = useRef(null)

  // Inject Telegram Login Widget for regular browser
  useEffect(() => {
    if (isAuthenticated || isTMA || !widgetRef.current) return

    window.onTelegramAuth = async (userData) => {
      const res = await fetch('/api/auth/widget', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      })
      if (res.ok) {
        const data = await res.json()
        login(data.token, data.user)
      }
    }

    const script = document.createElement('script')
    script.src = 'https://telegram.org/js/telegram-widget.js?22'
    script.setAttribute('data-telegram-login', import.meta.env.VITE_BOT_USERNAME ?? '')
    script.setAttribute('data-size', 'large')
    script.setAttribute('data-radius', '8')
    script.setAttribute('data-onauth', 'onTelegramAuth(user)')
    script.setAttribute('data-request-access', 'write')
    script.async = true
    widgetRef.current.appendChild(script)

    return () => {
      delete window.onTelegramAuth
    }
  }, [isAuthenticated, isTMA])

  const handleTMALogin = async () => {
    const res = await fetch('/api/auth/tma', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ init_data: initData }),
    })
    if (res.ok) {
      const data = await res.json()
      login(data.token, data.user)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ message }),
    })
    setStatus(res.ok ? 'sent' : 'error')
  }

  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-xl">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-medium tracking-widest text-indigo-400 uppercase">
            Связаться
          </p>
          <h2 className="text-4xl font-extrabold sm:text-5xl">Написать мне</h2>
          <p className="mt-4 text-gray-400">Расскажите о задаче — отвечу в течение дня.</p>
        </div>

        {status === 'sent' ? (
          <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-10 text-center">
            <p className="text-xl font-semibold">Сообщение отправлено!</p>
            <p className="mt-2 text-gray-400">Свяжусь с вами в ближайшее время.</p>
          </div>
        ) : !isAuthenticated ? (
          // ── Auth gate ──────────────────────────────────────────
          <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-10 text-center">
            <p className="mb-6 text-gray-400">
              Для отправки сообщения войдите через Telegram
            </p>
            {isTMA ? (
              <button
                onClick={handleTMALogin}
                className="rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-8 py-3 font-semibold text-white transition-opacity hover:opacity-90"
              >
                Войти через Telegram
              </button>
            ) : (
              <div ref={widgetRef} className="flex justify-center" />
            )}
          </div>
        ) : (
          // ── Form ───────────────────────────────────────────────
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-bold text-indigo-400">
                  {user.first_name[0]}
                </div>
                <span className="text-sm text-gray-300">
                  {user.first_name}{user.last_name ? ` ${user.last_name}` : ''}
                  {user.username && <span className="ml-1.5 text-gray-500">@{user.username}</span>}
                </span>
              </div>
              <button
                type="button"
                onClick={logout}
                className="text-gray-600 transition-colors hover:text-gray-400"
                title="Выйти"
              >
                <LogOut size={16} />
              </button>
            </div>

            <div>
              <label className="mb-1.5 block text-sm text-gray-400" htmlFor="message">
                Задача
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Расскажите, что нужно сделать..."
                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder-gray-600 outline-none transition focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30"
              />
            </div>

            {status === 'error' && (
              <p className="text-sm text-red-400">Ошибка отправки. Попробуйте ещё раз.</p>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 py-3 font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {status === 'sending' ? 'Отправка...' : <><Send size={16} /> Отправить</>}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
