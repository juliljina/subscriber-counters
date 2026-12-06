window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-06T02:58:01.976Z",
  "channels": {
    "methodyzer": {
      "ok": true,
      "username": "methodyzer",
      "title": "Методайзер",
      "url": "https://t.me/methodyzer",
      "count": 23455,
      "formatted": "23 455 подписчиков",
      "updatedAt": "2026-12-06T02:58:01.976Z",
      "source": "telegram",
      "stale": false
    },
    "bogatyiillustartor": {
      "ok": true,
      "username": "bogatyiillustartor",
      "title": "Богатый иллюстратор (ArtCosmos School)",
      "url": "https://t.me/bogatyiillustartor",
      "count": 16031,
      "formatted": "16 031 подписчик",
      "updatedAt": "2026-12-06T02:58:01.976Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
