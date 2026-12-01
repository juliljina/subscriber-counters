window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-01T10:23:39.380Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1877,
      "formatted": "1 877 подписчиков",
      "updatedAt": "2026-12-01T10:23:39.380Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
