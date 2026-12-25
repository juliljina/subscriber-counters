window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-25T02:10:29.385Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1987,
      "formatted": "1 987 подписчиков",
      "updatedAt": "2026-12-25T02:10:29.385Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
