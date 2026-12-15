window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-15T15:55:11.435Z",
  "channels": {
    "methodyzer": {
      "ok": true,
      "username": "methodyzer",
      "title": "Методайзер",
      "url": "https://t.me/methodyzer",
      "count": 23713,
      "formatted": "23 713 подписчиков",
      "updatedAt": "2026-12-15T15:55:11.435Z",
      "source": "telegram",
      "stale": false
    },
    "bogatyiillustartor": {
      "ok": true,
      "username": "bogatyiillustartor",
      "title": "Богатый иллюстратор (ArtCosmos School)",
      "url": "https://t.me/bogatyiillustartor",
      "count": 16003,
      "formatted": "16 003 подписчика",
      "updatedAt": "2026-12-15T15:55:11.435Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
