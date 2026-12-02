window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-02T17:14:23.500Z",
  "channels": {
    "methodyzer": {
      "ok": true,
      "username": "methodyzer",
      "title": "Методайзер",
      "url": "https://t.me/methodyzer",
      "count": 23375,
      "formatted": "23 375 подписчиков",
      "updatedAt": "2026-12-02T17:14:23.500Z",
      "source": "telegram",
      "stale": false
    },
    "bogatyiillustartor": {
      "ok": true,
      "username": "bogatyiillustartor",
      "title": "Богатый иллюстратор (ArtCosmos School)",
      "url": "https://t.me/bogatyiillustartor",
      "count": 16033,
      "formatted": "16 033 подписчика",
      "updatedAt": "2026-12-02T17:14:23.500Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
