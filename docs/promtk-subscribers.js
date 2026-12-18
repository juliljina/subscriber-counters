window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-18T01:13:23.414Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1930,
      "formatted": "1 930 подписчиков",
      "updatedAt": "2026-12-18T01:13:23.414Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
