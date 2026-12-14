window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-14T09:50:29.027Z",
  "channels": {
    "methodyzer": {
      "ok": true,
      "username": "methodyzer",
      "title": "Методайзер",
      "url": "https://t.me/methodyzer",
      "count": 23651,
      "formatted": "23 651 подписчик",
      "updatedAt": "2026-12-14T09:50:29.027Z",
      "source": "telegram",
      "stale": false
    },
    "bogatyiillustartor": {
      "ok": true,
      "username": "bogatyiillustartor",
      "title": "Богатый иллюстратор (ArtCosmos School)",
      "url": "https://t.me/bogatyiillustartor",
      "count": 16011,
      "formatted": "16 011 подписчиков",
      "updatedAt": "2026-12-14T09:50:29.027Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
