window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-04T10:55:23.303Z",
  "channels": {
    "methodyzer": {
      "ok": true,
      "username": "methodyzer",
      "title": "Методайзер",
      "url": "https://t.me/methodyzer",
      "count": 23416,
      "formatted": "23 416 подписчиков",
      "updatedAt": "2026-12-04T10:55:23.303Z",
      "source": "telegram",
      "stale": false
    },
    "bogatyiillustartor": {
      "ok": true,
      "username": "bogatyiillustartor",
      "title": "Богатый иллюстратор (ArtCosmos School)",
      "url": "https://t.me/bogatyiillustartor",
      "count": 16027,
      "formatted": "16 027 подписчиков",
      "updatedAt": "2026-12-04T10:55:23.303Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
