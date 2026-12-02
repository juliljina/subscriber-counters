window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-02T17:14:24.133Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1885,
      "formatted": "1 885 подписчиков",
      "updatedAt": "2026-12-02T17:14:24.133Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
