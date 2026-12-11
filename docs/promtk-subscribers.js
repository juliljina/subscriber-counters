window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-11T11:23:16.281Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1908,
      "formatted": "1 908 подписчиков",
      "updatedAt": "2026-12-11T11:23:16.281Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
