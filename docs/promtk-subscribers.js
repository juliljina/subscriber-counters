window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2027-01-01T02:27:23.470Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 2006,
      "formatted": "2 006 подписчиков",
      "updatedAt": "2027-01-01T02:27:23.470Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
