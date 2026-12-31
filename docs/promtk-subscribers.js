window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-31T02:09:18.891Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1998,
      "formatted": "1 998 подписчиков",
      "updatedAt": "2026-12-31T02:09:18.891Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
