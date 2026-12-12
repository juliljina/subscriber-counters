window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-12T11:42:31.960Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1911,
      "formatted": "1 911 подписчиков",
      "updatedAt": "2026-12-12T11:42:31.960Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
