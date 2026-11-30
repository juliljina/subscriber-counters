window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-11-30T03:08:08.158Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1882,
      "formatted": "1 882 подписчика",
      "updatedAt": "2026-11-30T03:08:08.158Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
