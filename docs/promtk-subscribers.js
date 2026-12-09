window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-09T06:26:46.420Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1904,
      "formatted": "1 904 подписчика",
      "updatedAt": "2026-12-09T06:26:46.420Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
