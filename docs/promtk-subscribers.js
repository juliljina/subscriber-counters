window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-23T01:57:19.474Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1983,
      "formatted": "1 983 подписчика",
      "updatedAt": "2026-12-23T01:57:19.474Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
