window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-18T01:13:22.796Z",
  "channels": {
    "methodyzer": {
      "ok": true,
      "username": "methodyzer",
      "title": "Методайзер",
      "url": "https://t.me/methodyzer",
      "count": 23747,
      "formatted": "23 747 подписчиков",
      "updatedAt": "2026-12-18T01:13:22.796Z",
      "source": "telegram",
      "stale": false
    },
    "bogatyiillustartor": {
      "ok": true,
      "username": "bogatyiillustartor",
      "title": "Богатый иллюстратор (ArtCosmos School)",
      "url": "https://t.me/bogatyiillustartor",
      "count": 15989,
      "formatted": "15 989 подписчиков",
      "updatedAt": "2026-12-18T01:13:22.796Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
