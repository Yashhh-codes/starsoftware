// Fixes for older and locked-down browsers, loaded before the app
// (src/main.jsx), so the site opens everywhere instead of stopping on a
// missing feature. Each fix only applies where the browser lacks the
// feature; up-to-date browsers are untouched. What each covers:
//
// - Storage: localStorage / sessionStorage that throw when used (cookies
//   and site data blocked by a company policy or a privacy setting, old
//   Safari private windows) get an in-memory stand-in for the visit.
// - MediaQueryList.addEventListener (Safari < 14): mapped to addListener.
// - IntersectionObserver (Safari < 12.1): everything counts as on screen,
//   so content that waits to be scrolled into view simply shows.
// - ResizeObserver (Safari < 13.1, Chrome < 64): sizes reported when
//   observed and whenever the window resizes.
// - Object.fromEntries, Array flat/flatMap, String matchAll,
//   Promise.allSettled (Safari < 12.1–13, Chrome < 69–76).
// - <dialog> showModal/show/close (Safari < 15.4): opens as a fixed panel
//   (styled in src/index.css), so the demo form and cookie banner work.

const win = typeof window !== 'undefined' ? window : null;

function define(target, name, value) {
  if (target && typeof target[name] === 'undefined') {
    try {
      Object.defineProperty(target, name, { value, writable: true, configurable: true });
    } catch {
      // A browser that won't let it be defined keeps its own behaviour.
    }
  }
}

if (win) {
  // Storage that throws (blocked, or full in old private windows).
  const memoryStorage = () => {
    const data = new Map();
    return {
      get length() { return data.size; },
      key: (i) => [...data.keys()][i] ?? null,
      getItem: (k) => (data.has(String(k)) ? data.get(String(k)) : null),
      setItem: (k, v) => { data.set(String(k), String(v)); },
      removeItem: (k) => { data.delete(String(k)); },
      clear: () => { data.clear(); },
    };
  };
  for (const name of ['localStorage', 'sessionStorage']) {
    let works = false;
    try {
      const store = win[name];
      store.setItem('__star_test__', '1');
      store.removeItem('__star_test__');
      works = true;
    } catch {
      works = false;
    }
    if (!works) {
      try {
        Object.defineProperty(win, name, { value: memoryStorage(), configurable: true });
      } catch {
        // Can't replace it: code that uses it already guards against errors.
      }
    }
  }

  // MediaQueryList without addEventListener (Safari < 14).
  if (win.matchMedia) {
    const list = win.matchMedia('all');
    const proto = Object.getPrototypeOf(list);
    if (typeof list.addEventListener !== 'function' && typeof list.addListener === 'function') {
      proto.addEventListener = function addEventListener(type, listener) {
        if (type === 'change') this.addListener(listener);
      };
      proto.removeEventListener = function removeEventListener(type, listener) {
        if (type === 'change') this.removeListener(listener);
      };
    }
  }

  // IntersectionObserver: report every element as fully on screen.
  if (typeof win.IntersectionObserver !== 'function') {
    win.IntersectionObserver = class IntersectionObserver {
      constructor(callback) {
        this.callback = callback;
        this.root = null;
        this.rootMargin = '0px';
        this.thresholds = [0];
      }

      observe(target) {
        const rect = target.getBoundingClientRect();
        const entry = { target, isIntersecting: true, intersectionRatio: 1, boundingClientRect: rect, intersectionRect: rect, rootBounds: null, time: Date.now() };
        setTimeout(() => this.callback([entry], this), 0);
      }

      unobserve() {}

      disconnect() {}

      takeRecords() { return []; }
    };
  }

  // ResizeObserver: sizes on observe and on every window resize.
  if (typeof win.ResizeObserver !== 'function') {
    win.ResizeObserver = class ResizeObserver {
      constructor(callback) {
        this.callback = callback;
        this.targets = new Set();
        this.onResize = () => this.report([...this.targets]);
      }

      report(targets) {
        if (!targets.length) return;
        const entries = targets.map((target) => {
          const rect = target.getBoundingClientRect();
          const size = { inlineSize: rect.width, blockSize: rect.height };
          return { target, contentRect: rect, borderBoxSize: [size], contentBoxSize: [size] };
        });
        this.callback(entries, this);
      }

      observe(target) {
        if (!this.targets.size) win.addEventListener('resize', this.onResize);
        this.targets.add(target);
        setTimeout(() => this.report([target]), 0);
      }

      unobserve(target) {
        this.targets.delete(target);
        if (!this.targets.size) win.removeEventListener('resize', this.onResize);
      }

      disconnect() {
        this.targets.clear();
        win.removeEventListener('resize', this.onResize);
      }
    };
  }

  // <dialog> without showModal (Safari < 15.4): the element is a plain one.
  const dialog = document.createElement('dialog');
  if (typeof dialog.showModal !== 'function') {
    const proto = Object.getPrototypeOf(dialog);
    const open = function open() {
      this.setAttribute('open', '');
      this.classList.add('dialog-fallback');
    };
    define(proto, 'showModal', open);
    define(proto, 'show', open);
    define(proto, 'close', function close(returnValue) {
      if (!this.hasAttribute('open')) return;
      this.removeAttribute('open');
      this.classList.remove('dialog-fallback');
      if (returnValue !== undefined) this.returnValue = returnValue;
      this.dispatchEvent(new Event('close'));
    });
  }
}

// Language features from 2019–2020 that older browsers lack.
define(Object, 'fromEntries', (entries) => {
  const out = {};
  for (const [key, value] of entries) out[key] = value;
  return out;
});
define(Array.prototype, 'flat', function flat(depth = 1) {
  const go = (arr, d) => arr.reduce((acc, item) => (Array.isArray(item) && d > 0 ? acc.concat(go(item, d - 1)) : acc.concat([item])), []);
  return go(this, Math.floor(depth));
});
define(Array.prototype, 'flatMap', function flatMap(fn, thisArg) {
  return this.map(fn, thisArg).flat(1);
});
define(String.prototype, 'matchAll', function matchAll(re) {
  const rx = new RegExp(re, re.flags.includes('g') ? re.flags : `${re.flags}g`);
  const str = String(this);
  const out = [];
  let m;
  while ((m = rx.exec(str)) !== null) {
    out.push(m);
    if (m[0] === '') rx.lastIndex += 1;
  }
  return out[Symbol.iterator]();
});
define(Promise, 'allSettled', (items) => Promise.all([...items].map((p) => Promise.resolve(p).then(
  (value) => ({ status: 'fulfilled', value }),
  (reason) => ({ status: 'rejected', reason }),
))));
