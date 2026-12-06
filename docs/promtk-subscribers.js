window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-06T02:58:02.751Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1900,
      "formatted": "1 900 подписчиков",
      "updatedAt": "2026-12-06T02:58:02.751Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
