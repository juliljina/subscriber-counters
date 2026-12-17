window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-17T02:02:36.139Z",
  "channels": {
    "methodyzer": {
      "ok": true,
      "username": "methodyzer",
      "title": "Методайзер",
      "url": "https://t.me/methodyzer",
      "count": 23736,
      "formatted": "23 736 подписчиков",
      "updatedAt": "2026-12-17T02:02:36.139Z",
      "source": "telegram",
      "stale": false
    },
    "bogatyiillustartor": {
      "ok": true,
      "username": "bogatyiillustartor",
      "title": "Богатый иллюстратор (ArtCosmos School)",
      "url": "https://t.me/bogatyiillustartor",
      "count": 15997,
      "formatted": "15 997 подписчиков",
      "updatedAt": "2026-12-17T02:02:36.139Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
