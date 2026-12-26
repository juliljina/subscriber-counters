window.TelegramSubscriberCounts = {
  "version": 1,
  "generatedAt": "2026-12-26T02:01:10.921Z",
  "channels": {
    "promtk": {
      "ok": true,
      "username": "promtk",
      "title": "ПРО МТК",
      "url": "https://t.me/promtk",
      "count": 1985,
      "formatted": "1 985 подписчиков",
      "updatedAt": "2026-12-26T02:01:10.921Z",
      "source": "telegram",
      "stale": false
    }
  }
};
window.dispatchEvent(new CustomEvent('telegram-subscribers:loaded', { detail: window.TelegramSubscriberCounts }));
