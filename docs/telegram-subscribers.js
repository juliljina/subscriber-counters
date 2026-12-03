window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-03T21:19:55.451Z",
  "channels": {
    "methodyzer": {
      "ok": true,
      "username": "methodyzer",
      "title": "Методайзер",
      "url": "https://t.me/methodyzer",
      "count": 23405,
      "formatted": "23 405 подписчиков",
      "updatedAt": "2026-12-03T21:19:55.451Z",
      "source": "telegram",
      "stale": false
    },
    "bogatyiillustartor": {
      "ok": true,
      "username": "bogatyiillustartor",
      "title": "Богатый иллюстратор (ArtCosmos School)",
      "url": "https://t.me/bogatyiillustartor",
      "count": 16024,
      "formatted": "16 024 подписчика",
      "updatedAt": "2026-12-03T21:19:55.451Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
