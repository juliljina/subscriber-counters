window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-05T03:20:17.141Z",
  "channels": {
    "methodyzer": {
      "ok": true,
      "username": "methodyzer",
      "title": "Методайзер",
      "url": "https://t.me/methodyzer",
      "count": 23423,
      "formatted": "23 423 подписчика",
      "updatedAt": "2026-12-05T03:20:17.141Z",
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
      "updatedAt": "2026-12-05T03:20:17.141Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
