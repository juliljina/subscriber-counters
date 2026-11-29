window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-11-29T02:49:59.038Z",
  "channels": {
    "methodyzer": {
      "ok": true,
      "username": "methodyzer",
      "title": "Методайзер",
      "url": "https://t.me/methodyzer",
      "count": 23264,
      "formatted": "23 264 подписчика",
      "updatedAt": "2026-11-29T02:49:59.038Z",
      "source": "telegram",
      "stale": false
    },
    "bogatyiillustartor": {
      "ok": true,
      "username": "bogatyiillustartor",
      "title": "Богатый иллюстратор (ArtCosmos School)",
      "url": "https://t.me/bogatyiillustartor",
      "count": 16064,
      "formatted": "16 064 подписчика",
      "updatedAt": "2026-11-29T02:49:59.038Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
