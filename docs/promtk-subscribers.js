window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-22T03:00:25.861Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1972,
      "formatted": "1 972 подписчика",
      "updatedAt": "2026-12-22T03:00:25.861Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
