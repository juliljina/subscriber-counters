window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2027-01-02T02:25:23.633Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 2009,
      "formatted": "2 009 подписчиков",
      "updatedAt": "2027-01-02T02:25:23.633Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
