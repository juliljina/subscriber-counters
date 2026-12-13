window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-13T09:25:48.386Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1914,
      "formatted": "1 914 подписчиков",
      "updatedAt": "2026-12-13T09:25:48.386Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
