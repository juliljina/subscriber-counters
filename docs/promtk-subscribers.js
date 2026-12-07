window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-07T02:59:40.733Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1902,
      "formatted": "1 902 подписчика",
      "updatedAt": "2026-12-07T02:59:40.733Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
