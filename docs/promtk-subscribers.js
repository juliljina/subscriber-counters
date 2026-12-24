window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-24T02:15:16.938Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1984,
      "formatted": "1 984 подписчика",
      "updatedAt": "2026-12-24T02:15:16.938Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
