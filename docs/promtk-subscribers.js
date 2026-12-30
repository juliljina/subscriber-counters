window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-30T02:26:39.077Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1997,
      "formatted": "1 997 подписчиков",
      "updatedAt": "2026-12-30T02:26:39.077Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
