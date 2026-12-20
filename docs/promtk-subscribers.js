window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-20T00:29:22.708Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1947,
      "formatted": "1 947 подписчиков",
      "updatedAt": "2026-12-20T00:29:22.708Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
