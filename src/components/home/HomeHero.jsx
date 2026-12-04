import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { DEMO_PATH } from '../../data/demo';

const CUSTOMER_LOGOS = [
  { src: '/home/img/color/nucor-skyline.png', alt: 'Nucor Skyline', width: 112, height: 34 },
  { src: '/home/img/color/american-piping-products.png', alt: 'American Piping Products', width: 115, height: 34 },
  { src: '/home/img/color/mitsubishi-electric.svg', alt: 'Mitsubishi Electric', width: 95, height: 40 },
  { src: '/home/img/color/coilplus.png', alt: 'Coilplus', width: 122, height: 30 },
  { src: '/home/img/color/invera.png', alt: 'Invera', width: 124, height: 20 },
  { src: '/home/img/color/wilbanks.png', alt: 'Wilbanks', width: 140, height: 28 },
];

// Phones show the ribbon as a still image; larger screens play the video over
// it. On a phone the video's first frame became the page's "largest content"
// for Core Web Vitals and only appeared seconds after loading (Dec 2026).
const SMALL_SCREEN = '(max-width: 720px)';
const RIBBON_STILL = '/home/media/hero-ribbon.jpg';
const RIBBON_SPEED = 0.6;

export default function HomeHero() {
  const clipRef = useRef(null);
  const heroRef = useRef(null);
  const logosRef = useRef(null);
  const videoRef = useRef(null);
  const reduce = usePrefersReducedMotion();
  const ribbonOnScreen = useInView(clipRef, { threshold: 0 });
  // The ribbon is decoration: its poster shows at once, and the video only
  // starts downloading after the page has loaded, so it never competes with
  // the text and images that make up the first view.
  const [pageLoaded, setPageLoaded] = useState(() => typeof document !== 'undefined' && document.readyState === 'complete');
  // Decided once, in the browser: the prerendered page (no window) has the
  // still image only, and the video is added on larger screens.
  const [playVideo] = useState(() => typeof window !== 'undefined' && !window.matchMedia(SMALL_SCREEN).matches);

  // The ribbon runs from the top of the page (behind the navbar) down to the
  // top edge of the logo strip. Phones rotate it, so they need its size too.
  useLayoutEffect(() => {
    const clip = clipRef.current;
    const logos = logosRef.current;
    if (!clip || !logos) return undefined;
    const size = () => {
      const top = clip.parentElement.getBoundingClientRect().top;
      const height = Math.round(logos.getBoundingClientRect().top - top);
      clip.style.height = `${height}px`;
      clip.style.setProperty('--rib-h', `${height}px`);
      clip.style.setProperty('--rib-w', `${clip.clientWidth}px`);
    };
    size();
    window.addEventListener('resize', size);
    document.fonts?.ready.then(size);
    const observer = 'ResizeObserver' in window ? new ResizeObserver(size) : null;
    observer?.observe(heroRef.current);
    return () => {
      window.removeEventListener('resize', size);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (pageLoaded) return undefined;
    const done = () => setPageLoaded(true);
    window.addEventListener('load', done, { once: true });
    return () => window.removeEventListener('load', done);
  }, [pageLoaded]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // Played a little slower than recorded, so the ribbon drifts rather than rushes.
    video.playbackRate = RIBBON_SPEED;
    if (!reduce && ribbonOnScreen && pageLoaded) video.play()?.catch(() => {});
    else video.pause();
  }, [reduce, ribbonOnScreen, pageLoaded]);

  // The marquee scrolls exactly one set's width, so a second copy makes the
  // loop seamless. Reduced motion shows a still row of one set.
  const logoSets = reduce ? [CUSTOMER_LOGOS] : [CUSTOMER_LOGOS, CUSTOMER_LOGOS];

  return (
    <>
      <div className="rib-clip" ref={clipRef} aria-hidden="true">
        {/* The still ribbon, fetched first: all a phone shows, and what larger
            screens show until the video starts over it. */}
        <img className="hero-ribbon" src={RIBBON_STILL} alt="" width="1920" height="1080" fetchPriority="high" />
        {playVideo && (
          <video
            ref={videoRef}
            className="hero-ribbon"
            src="/home/media/hero-ribbon.mp4"
            poster={RIBBON_STILL}
            muted
            loop
            playsInline
            preload="none"
          />
        )}
      </div>

      <section className="hero" id="hero" ref={heroRef}>
        <div className="wrap hero-in">
          {/* One run of text, so a narrow screen wraps it like a sentence; the
              no-break space keeps "Star: 10M+" together on the last line. */}
          <p className="ticker">
            <span className="ticker-t">Documents processed with Star:&nbsp;<b>10M+</b></span>
          </p>
          <h1 className="hero-h1">
            Turn complex documents into <em>trusted, ERP-ready data.</em>{' '}
            <span>
              We bridge document intelligence and workflow automation, transforming unstructured information into
              verified data and actionable business outcomes through intelligent AI&#8209;driven execution.
            </span>
          </h1>
          <a className="btn btn-primary btn-lg" href={DEMO_PATH}>
            Request a demo
            <Icon name="arr" />
          </a>
        </div>

        <div className="logos" ref={logosRef}>
          <div className="wrap logos-in">
            <p className="logos-label">Trusted by teams processing critical business documents</p>
            <div className="logos-mq">
              <ul className={`logos-list${reduce ? ' is-still' : ''}`} aria-label="Customers">
                {logoSets.map((set, copy) =>
                  set.map((logo) => (
                    <li key={`${copy}-${logo.alt}`} aria-hidden={copy > 0 || undefined}>
                      <img
                        src={logo.src}
                        alt={copy > 0 ? '' : logo.alt}
                        width={logo.width}
                        height={logo.height}
                      />
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
