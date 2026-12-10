window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-10T10:09:01.873Z",
  "channels": {
    "methodyzer": {
      "ok": true,
      "username": "methodyzer",
      "title": "Методайзер",
      "url": "https://t.me/methodyzer",
      "count": 23512,
      "formatted": "23 512 подписчиков",
      "updatedAt": "2026-12-10T10:09:01.873Z",
      "source": "telegram",
      "stale": false
    },
    "bogatyiillustartor": {
      "ok": true,
      "username": "bogatyiillustartor",
      "title": "Богатый иллюстратор (ArtCosmos School)",
      "url": "https://t.me/bogatyiillustartor",
      "count": 16019,
      "formatted": "16 019 подписчиков",
      "updatedAt": "2026-12-10T10:09:01.873Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
