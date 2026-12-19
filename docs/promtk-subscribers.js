window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-19T01:00:50.146Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1942,
      "formatted": "1 942 подписчика",
      "updatedAt": "2026-12-19T01:00:50.146Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
