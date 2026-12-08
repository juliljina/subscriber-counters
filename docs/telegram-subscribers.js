window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-08T07:25:08.537Z",
  "channels": {
    "methodyzer": {
      "ok": true,
      "username": "methodyzer",
      "title": "Методайзер",
      "url": "https://t.me/methodyzer",
      "count": 23504,
      "formatted": "23 504 подписчика",
      "updatedAt": "2026-12-08T07:25:08.537Z",
      "source": "telegram",
      "stale": false
    },
    "bogatyiillustartor": {
      "ok": true,
      "username": "bogatyiillustartor",
      "title": "Богатый иллюстратор (ArtCosmos School)",
      "url": "https://t.me/bogatyiillustartor",
      "count": 16021,
      "formatted": "16 021 подписчик",
      "updatedAt": "2026-12-08T07:25:08.537Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
