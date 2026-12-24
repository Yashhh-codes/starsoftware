import React from 'react';

// If the app hits an error it can't recover from (an old browser missing a
// feature, a bad response, a bug), React would otherwise remove the whole
// page and leave the visitor a blank screen. Instead the page falls back
// to the ready-made HTML the build wrote for it (its full text, links,
// header and footer; see scripts/prerender.mjs and api/page.js), taken
// from #root before the app started. With no such HTML, a short message
// with a reload button and a link home.
// The ready-made HTML arrives in parts that React stitches together just
// after the page loads (a hidden <div id="S:n"> moved into <template
// id="B:n">); the app may start, and fail, before that has happened. Do the
// stitching here, and drop the scripts that did it (they don't run again).
function readyMade(html) {
  const tpl = document.createElement('template');
  tpl.innerHTML = html;
  const page = tpl.content;
  page.querySelectorAll('div[hidden][id^="S:"]').forEach((part) => {
    const slot = page.querySelector(`template[id="B:${part.id.slice(2)}"]`);
    if (slot) {
      slot.replaceWith(...part.childNodes);
      part.remove();
    } else {
      part.removeAttribute('hidden');
    }
  });
  page.querySelectorAll('script').forEach((node) => node.remove());
  return tpl.innerHTML;
}

export default class AppSafetyNet extends React.Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error('The page failed to load; showing the ready-made page instead.', error, info?.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    const { fallbackHtml } = this.props;
    if (fallbackHtml && fallbackHtml.trim()) {
      return <div className="app-fallback" dangerouslySetInnerHTML={{ __html: readyMade(fallbackHtml) }} />;
    }
    return (
      <div className="app-fallback app-fallback--message" role="alert">
        <p>Sorry, this page didn&rsquo;t load properly.</p>
        <p>
          <button type="button" onClick={() => window.location.reload()}>Reload the page</button>
          {' or '}
          <a href="/">go to the homepage</a>.
        </p>
      </div>
    );
  }
}
