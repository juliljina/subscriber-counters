window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-22T03:00:25.171Z",
  "channels": {
    "methodyzer": {
      "ok": true,
      "username": "methodyzer",
      "title": "Методайзер",
      "url": "https://t.me/methodyzer",
      "count": 23916,
      "formatted": "23 916 подписчиков",
      "updatedAt": "2026-12-22T03:00:25.171Z",
      "source": "telegram",
      "stale": false
    },
    "bogatyiillustartor": {
      "ok": true,
      "username": "bogatyiillustartor",
      "title": "Богатый иллюстратор (ArtCosmos School)",
      "url": "https://t.me/bogatyiillustartor",
      "count": 15971,
      "formatted": "15 971 подписчик",
      "updatedAt": "2026-12-22T03:00:25.171Z",
      "source": "telegram",
      "stale": false
    },
    "rustartupgrants": {
      "ok": true,
      "username": "rustartupgrants",
      "title": "Гранты стартапам",
      "url": "https://t.me/rustartupgrants",
      "count": 5692,
      "formatted": "5 692 подписчика",
      "updatedAt": "2026-12-22T03:00:25.171Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
