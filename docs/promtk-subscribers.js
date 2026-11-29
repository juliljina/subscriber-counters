window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-11-29T02:49:59.859Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1883,
      "formatted": "1 883 подписчика",
      "updatedAt": "2026-11-29T02:49:59.859Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
