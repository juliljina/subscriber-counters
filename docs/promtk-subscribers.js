window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-08T07:25:09.305Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1906,
      "formatted": "1 906 подписчиков",
      "updatedAt": "2026-12-08T07:25:09.305Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
