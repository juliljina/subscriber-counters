window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-11T11:23:15.503Z",
  "channels": {
    "methodyzer": {
      "ok": true,
      "username": "methodyzer",
      "title": "Методайзер",
      "url": "https://t.me/methodyzer",
      "count": 23539,
      "formatted": "23 539 подписчиков",
      "updatedAt": "2026-12-11T11:23:15.503Z",
      "source": "telegram",
      "stale": false
    },
    "bogatyiillustartor": {
      "ok": true,
      "username": "bogatyiillustartor",
      "title": "Богатый иллюстратор (ArtCosmos School)",
      "url": "https://t.me/bogatyiillustartor",
      "count": 16018,
      "formatted": "16 018 подписчиков",
      "updatedAt": "2026-12-11T11:23:15.503Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
