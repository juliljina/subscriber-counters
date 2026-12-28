window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-28T01:56:43.775Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1996,
      "formatted": "1 996 подписчиков",
      "updatedAt": "2026-12-28T01:56:43.775Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
