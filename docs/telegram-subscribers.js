window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-19T01:00:49.253Z",
  "channels": {
    "methodyzer": {
      "ok": true,
      "username": "methodyzer",
      "title": "Методайзер",
      "url": "https://t.me/methodyzer",
      "count": 23730,
      "formatted": "23 730 подписчиков",
      "updatedAt": "2026-12-19T01:00:49.253Z",
      "source": "telegram",
      "stale": false
    },
    "bogatyiillustartor": {
      "ok": true,
      "username": "bogatyiillustartor",
      "title": "Богатый иллюстратор (ArtCosmos School)",
      "url": "https://t.me/bogatyiillustartor",
      "count": 15984,
      "formatted": "15 984 подписчика",
      "updatedAt": "2026-12-19T01:00:49.253Z",
      "source": "telegram",
      "stale": false
    },
    "rustartupgrants": {
      "ok": true,
      "username": "rustartupgrants",
      "title": "Гранты стартапам",
      "url": "https://t.me/rustartupgrants",
      "count": 5672,
      "formatted": "5 672 подписчика",
      "updatedAt": "2026-12-19T01:00:49.253Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
