window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-27T01:11:13.800Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1992,
      "formatted": "1 992 подписчика",
      "updatedAt": "2026-12-27T01:11:13.800Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
