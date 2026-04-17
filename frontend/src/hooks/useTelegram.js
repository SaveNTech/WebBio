const tg = window.Telegram?.WebApp

export function useTelegram() {
  return {
    tg,
    isTMA: Boolean(tg?.initData),
    initData: tg?.initData ?? '',
    tgUser: tg?.initDataUnsafe?.user ?? null,
  }
}
