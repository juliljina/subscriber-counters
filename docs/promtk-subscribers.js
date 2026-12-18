window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-18T06:33:43.048Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1931,
      "formatted": "1 931 подписчик",
      "updatedAt": "2026-12-18T06:33:43.048Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
