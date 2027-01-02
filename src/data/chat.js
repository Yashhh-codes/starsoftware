// The live chat behind the floating star icon (FloatingTalk.jsx, LiveChat.jsx):
// HubSpot live chat, answered by Star's own people.
//
// VITE_LIVE_CHAT, set where the site is built, decides who sees it:
// - not set, or "test": only someone who opens the site with ?test_chat=true
//   (HubSpot's own display rule uses the same words), for the rest of that
//   browser tab; everyone else keeps the floating "Talk to us" button
// - "on": everyone
// - "off": nobody
//
// On localhost (npm run dev) it is always on and is the real HubSpot chat (its
// test link is added for you): messages reach the team's inbox. Opened with
// ?practice_chat=true, that browser tab gets a stand-in instead
// (src/dev/live-chat/) that sends nothing.
const setting = import.meta.env.VITE_LIVE_CHAT;
export const CHAT_MODE = import.meta.env.DEV || setting === 'on' ? 'on' : setting === 'off' ? 'off' : 'test';

const TEST_KEY = 'star-chat-test';
const PRACTICE_KEY = 'star-chat-practice';
const OPEN_KEY = 'star-live-chat';

const store = {
  get(key) {
    try { return window.sessionStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try {
      if (value) window.sessionStorage.setItem(key, value);
      else window.sessionStorage.removeItem(key);
    } catch {
      // Storage blocked: the chat still works, it just isn't reopened.
    }
  },
};

// Whether this visitor gets the chat (see "test" above).
export function chatForVisitor() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('test_chat') === 'true') store.set(TEST_KEY, '1');
  if (import.meta.env.DEV && params.get('practice_chat') === 'true') store.set(PRACTICE_KEY, '1');
  return CHAT_MODE === 'test' ? store.get(TEST_KEY) === '1' : CHAT_MODE === 'on';
}

// The chat's page, with the site page it was opened from, so the person
// answering can see it in HubSpot.
export function chatWindowUrl() {
  const params = new URLSearchParams({ from: window.location.pathname });
  if (import.meta.env.DEV || store.get(TEST_KEY) === '1') params.set('test_chat', 'true');
  const practice = import.meta.env.DEV && store.get(PRACTICE_KEY) === '1';
  const page = practice ? '/src/dev/live-chat/window.html' : '/live-chat/window.html';
  return `${page}?${params}`;
}

// A conversation under way comes back after a page reload: "open" or "min".
export const savedChat = () => store.get(OPEN_KEY);
export const saveChatState = (state) => store.set(OPEN_KEY, state);
