window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-11-30T03:08:07.581Z",
  "channels": {
    "methodyzer": {
      "ok": true,
      "username": "methodyzer",
      "title": "Методайзер",
      "url": "https://t.me/methodyzer",
      "count": 23294,
      "formatted": "23 294 подписчика",
      "updatedAt": "2026-11-30T03:08:07.581Z",
      "source": "telegram",
      "stale": false
    },
    "bogatyiillustartor": {
      "ok": true,
      "username": "bogatyiillustartor",
      "title": "Богатый иллюстратор (ArtCosmos School)",
      "url": "https://t.me/bogatyiillustartor",
      "count": 16050,
      "formatted": "16 050 подписчиков",
      "updatedAt": "2026-11-30T03:08:07.581Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
