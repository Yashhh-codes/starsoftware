// HubSpot's live chat in a page of its own, shown inside the site's chat
// window (src/components/LiveChat.jsx). It is kept apart from the site so that
// HubSpot's script can't reach the site's forms, leads or visitor tracking:
// - window.html lets only the chat's own scripts run;
// - the visitor cookies below can't be written or read from here. The site's
//   forms send "hubspotutk" with a lead when it exists, so a chat must never
//   create it (two people on one computer could be joined into one contact).
// Plain JavaScript: this file is served as it is, not built.
(function () {
  'use strict';
  var loader = document.currentScript.getAttribute('data-loader');
  var WAIT = 15000;
  var VISITOR_COOKIES = /^\s*(hubspotutk|__hstc|__hssc|__hssrc|__hs_do_not_track)\s*=/;

  var real = Object.getOwnPropertyDescriptor(Document.prototype, 'cookie');
  if (real && real.configurable) {
    Object.defineProperty(document, 'cookie', {
      configurable: false,
      get: function () {
        return real.get.call(document).split(';').filter(function (c) { return !VISITOR_COOKIES.test(c); }).join(';').trim();
      },
      set: function (value) {
        if (!VISITOR_COOKIES.test(String(value))) real.set.call(document, value);
      },
    });
  }

  // Tells the site's chat window what happened; never what was written.
  function tell(type, count) {
    if (window.parent !== window) window.parent.postMessage({ from: 'star-live-chat', type: type, count: count || 0 }, window.location.origin);
  }

  var settled = false;
  function settle(type) {
    if (settled) return;
    settled = true;
    clearTimeout(timer);
    tell(type);
  }
  // No chat after this long (blocked, offline, or not switched on in HubSpot):
  // the visitor is offered the contact page instead.
  var timer = setTimeout(function () { settle('failed'); }, WAIT);

  window.hsConversationsSettings = { loadImmediately: false, inlineEmbedSelector: '#chat' };
  window.hsConversationsOnReady = [function () {
    var chat = window.HubSpotConversations;
    chat.on('widgetLoaded', function () { settle('ready'); });
    chat.on('conversationStarted', function () { tell('started'); });
    chat.on('conversationClosed', function () { tell('ended'); });
    chat.on('unreadConversationCountChanged', function (event) { tell('unread', (event && event.unreadCount) || 0); });
    chat.widget.load();
  }];

  var script = document.createElement('script');
  script.id = 'hs-script-loader';
  script.async = true;
  script.src = loader;
  script.onerror = function () { settle('failed'); };
  document.body.appendChild(script);

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') tell('close');
  });
}());
