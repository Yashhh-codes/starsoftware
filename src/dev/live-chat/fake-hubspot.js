// Localhost only, never part of a build: a stand-in for HubSpot's chat with the
// same calls and events (https://developers.hubspot.com, chat widget SDK).
// It sends nothing anywhere; the replies are made up here and say so.
// ?fail=1 in the address of window.html acts as if the chat can't load.
(function () {
  const KEY = 'star-fake-hubspot';
  const listeners = {};
  const emit = (name, payload) => (listeners[name] || []).forEach((fn) => fn(payload));
  const read = () => { try { return JSON.parse(sessionStorage.getItem(KEY)) || { log: [] }; } catch { return { log: [] }; } };
  let state = read();
  const save = () => sessionStorage.setItem(KEY, JSON.stringify(state));
  let onScreen = true;
  let unread = 0;
  window.addEventListener('message', (e) => {
    if (e.origin !== window.location.origin || e.data?.from !== 'star-site') return;
    onScreen = e.data.open;
    if (onScreen && unread) { unread = 0; emit('unreadConversationCountChanged', { unreadCount: 0 }); }
  });

  const css = `
    #chat{display:flex;flex-direction:column;font:15px/1.5 system-ui,sans-serif;color:#33475b}
    .t{flex:none;padding:8px 16px;font-size:13px;color:#6b4a00;background:#fff4d6}
    .l{flex:1;min-height:0;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:12px}
    .m{max-width:80%;padding:10px 14px;border-radius:12px;background:#f0f3f7;align-self:flex-start;overflow-wrap:anywhere;white-space:pre-wrap}
    .m small{display:block;color:#516f90}.m.v{align-self:flex-end;background:#493ee5;color:#fff}
    form{flex:none;display:flex;gap:8px;padding:12px 16px;border-top:1px solid #dfe3eb}
    input{flex:1;min-width:0;height:44px;padding:0 12px;font:inherit;font-size:16px;border:1px solid #b7c3d0;border-radius:8px;box-sizing:border-box}
    form button{height:44px;padding:0 16px;font:inherit;font-weight:600;color:#fff;background:#493ee5;border:0;border-radius:8px}`;

  function render() {
    const root = document.querySelector('#chat');
    root.innerHTML = `<style>${css}</style><div class="t">Localhost test. Nothing is sent to HubSpot.</div><div class="l" role="log"></div><form><input aria-label="Message" placeholder="Write a message" autocomplete="off"><button>Send</button></form>`;
    const list = root.querySelector('.l');
    const add = ({ who, text }) => {
      const m = document.createElement('div');
      m.className = who === 'visitor' ? 'm v' : 'm';
      if (who !== 'visitor') { const s = document.createElement('small'); s.textContent = who; m.append(s); }
      m.append(text);
      list.append(m);
      list.scrollTop = list.scrollHeight;
    };
    const say = (entry) => { state.log.push(entry); save(); add(entry); };
    add({ who: 'Star Software', text: 'Hi, how can we help? Ask us anything and someone from our team will reply here.' });
    state.log.forEach(add);
    root.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = root.querySelector('input');
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      say({ who: 'visitor', text });
      const count = state.log.filter((m) => m.who === 'visitor').length;
      if (count === 1) {
        emit('conversationStarted', { conversation: { conversationId: 1 } });
        setTimeout(() => say({ who: 'Star Software', text: 'What email can we use if we get disconnected?' }), 700);
        return;
      }
      setTimeout(() => {
        say({ who: 'Test teammate', text: 'This is a test reply. On the real site, one of our people answers here.' });
        if (!onScreen) { unread += 1; emit('unreadConversationCountChanged', { unreadCount: unread }); }
      }, 3000);
    });
  }

  let loaded = false;
  window.HubSpotConversations = {
    on: (name, fn) => { (listeners[name] = listeners[name] || []).push(fn); },
    off: (name, fn) => { listeners[name] = (listeners[name] || []).filter((f) => f !== fn); },
    clear: () => { state = { log: [] }; save(); },
    widget: {
      load: () => { if (loaded) return; loaded = true; render(); emit('widgetLoaded', {}); },
      open() {}, close() {}, refresh() {}, remove() {},
      status: () => ({ loaded }),
    },
  };
  if (new URLSearchParams(window.location.search).has('fail')) return;
  // As HubSpot's real script would: try to write its visitor cookie.
  document.cookie = 'hubspotutk=test; path=/';
  setTimeout(() => (window.hsConversationsOnReady || []).forEach((fn) => fn()), 400);
}());
