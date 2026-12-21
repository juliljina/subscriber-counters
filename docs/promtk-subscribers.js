window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-21T00:54:48.320Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1950,
      "formatted": "1 950 подписчиков",
      "updatedAt": "2026-12-21T00:54:48.320Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
