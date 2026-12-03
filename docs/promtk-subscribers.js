window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-03T21:19:56.202Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1891,
      "formatted": "1 891 подписчик",
      "updatedAt": "2026-12-03T21:19:56.202Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
