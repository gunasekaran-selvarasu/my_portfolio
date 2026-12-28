'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

const INTERACTIVE = 'a, button, select, summary, input, textarea, label';
const MAX_TILT_DEGREES = 5;
const MAX_PHOTO_TILT_DEGREES = 10;

// How long each movement takes to close about two thirds of the gap, in milliseconds. Higher is softer.
const DOT_MS = 40;
const RING_MS = 110;
const TILT_MS = 160;

interface Tilt {
  /** Current rotation and lift (0 to 1), and where each one is heading */
  at: { x: number; y: number; lift: number };
  to: { x: number; y: number; lift: number };
}

// Spread by fixed arithmetic instead of Math.random, so server and browser render the same dots
const particles = Array.from({ length: 30 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 61 + 7) % 100}%`,
  size: 2 + ((i * 7) % 5),
  opacity: 0.25 + ((i * 3) % 5) / 10,
  duration: `${10 + ((i * 13) % 20)}s`,
  delay: `-${(i * 5) % 17}s`,
}));

/** Page-wide motion: drifting glow, particles, custom cursor, scroll reveals, card tilt and the back-to-top button. */
export default function Effects() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 500);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll reveals. Elements opt in with data-reveal="up | left | right".
  useEffect(() => {
    document.documentElement.dataset.effects = 'ready';

    const reveal = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.shown = '';
        reveal.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -20px 0px' });

    const watch = (root: ParentNode) =>
      root.querySelectorAll('[data-reveal]:not([data-shown])').forEach((element) => reveal.observe(element));
    watch(document);

    // Project cards are added later, when the query changes
    const added = new MutationObserver((records) => {
      for (const node of records.flatMap((record) => [...record.addedNodes])) {
        if (node instanceof HTMLElement && node.parentNode) watch(node.parentNode);
      }
    });
    added.observe(document.body, { childList: true, subtree: true });

    return () => {
      reveal.disconnect();
      added.disconnect();
    };
  }, []);

  // Cursor and card tilt: only with a mouse, and only when motion is welcome
  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const query = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    if (!dot || !ring || !query.matches) return;

    const mouse = { x: 0, y: 0 };
    const dotAt = { x: 0, y: 0 };
    const ringAt = { x: 0, y: 0 };
    let frame = 0;
    let isVisible = false;
    let ringScale = 1;
    let ringTarget = 1;
    let lastTime = 0;
    let hovered: HTMLElement | null = null;
    // Cards still moving: the one under the mouse, and any that are settling back
    const tilts = new Map<HTMLElement, Tilt>();

    const clearCard = (card: HTMLElement) => {
      card.style.removeProperty('transform');
      card.style.removeProperty('will-change');
      card.style.removeProperty('--tilt-x');
      card.style.removeProperty('--tilt-y');
      tilts.delete(card);
    };

    // Eased by elapsed time, so it feels the same on 60 Hz and 144 Hz screens
    const draw = (now: number) => {
      const elapsed = Math.min(now - lastTime, 50);
      lastTime = now;
      const ease = (ms: number) => 1 - Math.exp(-elapsed / ms);

      let distance = Math.abs(ringTarget - ringScale) * 20;
      for (const [at, ms] of [[dotAt, DOT_MS], [ringAt, RING_MS]] as const) {
        at.x += (mouse.x - at.x) * ease(ms);
        at.y += (mouse.y - at.y) * ease(ms);
        distance = Math.max(distance, Math.abs(mouse.x - at.x), Math.abs(mouse.y - at.y));
      }
      ringScale += (ringTarget - ringScale) * ease(RING_MS);
      dot.style.transform = `translate3d(${dotAt.x - 4}px, ${dotAt.y - 4}px, 0)`;
      ring.style.transform = `translate3d(${ringAt.x - 20}px, ${ringAt.y - 20}px, 0) scale(${ringScale})`;

      for (const [card, { at, to }] of tilts) {
        let gap = 0;
        for (const key of ['x', 'y', 'lift'] as const) {
          at[key] += (to[key] - at[key]) * ease(TILT_MS);
          gap = Math.max(gap, Math.abs(to[key] - at[key]));
        }
        if (gap < 0.005 && to.lift === 0) {
          clearCard(card);
          continue;
        }
        card.style.transform =
          `perspective(1000px) translateY(${(-6 * at.lift).toFixed(3)}px) rotateX(${at.x.toFixed(3)}deg) rotateY(${at.y.toFixed(3)}deg) scale(${(1 + 0.015 * at.lift).toFixed(4)})`;
        // The hero photo also shifts its layers (.depth-mid and .depth-front in index.css)
        if (card.dataset.tilt === 'depth') {
          card.style.setProperty('--tilt-x', at.x.toFixed(3));
          card.style.setProperty('--tilt-y', at.y.toFixed(3));
        }
        if (gap >= 0.005) distance = Math.max(distance, 1);
      }

      // Stop drawing once everything has settled
      frame = distance > 0.1 ? requestAnimationFrame(draw) : 0;
    };

    const startDrawing = () => {
      if (frame) return;
      lastTime = performance.now();
      frame = requestAnimationFrame(draw);
    };

    const setVisible = (next: boolean) => {
      isVisible = next;
      dot.style.opacity = ring.style.opacity = next ? '1' : '0';
    };

    const releaseCard = () => {
      const tilt = hovered && tilts.get(hovered);
      if (tilt) tilt.to = { x: 0, y: 0, lift: 0 };
      hovered = null;
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      if (!isVisible) {
        Object.assign(dotAt, mouse);
        Object.assign(ringAt, mouse);
        setVisible(true);
      }

      const target = event.target instanceof Element ? event.target : null;
      ringTarget = target?.closest(INTERACTIVE) ? 1.5 : 1;

      const card = target?.closest<HTMLElement>('[data-tilt]') ?? null;
      if (card !== hovered) releaseCard();
      if (card) {
        hovered = card;
        const tilt = tilts.get(card) ?? { at: { x: 0, y: 0, lift: 0 }, to: { x: 0, y: 0, lift: 0 } };
        // The centre and the layout size stay put while the card tilts, so the tilt never feeds back into itself
        const box = card.getBoundingClientRect();
        const x = (event.clientX - box.left - box.width / 2) / card.offsetWidth;
        const y = (event.clientY - box.top - box.height / 2) / card.offsetHeight;
        const degrees = card.dataset.tilt === 'depth' ? MAX_PHOTO_TILT_DEGREES : MAX_TILT_DEGREES;
        tilt.to = { x: y * degrees, y: -x * degrees, lift: 1 };
        tilts.set(card, tilt);
        card.style.willChange = 'transform';
      }
      startDrawing();
    };

    // Embedded frames swallow mouse events, so hide the cursor there instead of leaving it stuck at the edge
    const handleOver = (event: PointerEvent) => {
      if (event.target instanceof HTMLIFrameElement) setVisible(false);
    };
    const handleLeave = () => {
      setVisible(false);
      releaseCard();
      startDrawing();
    };

    document.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerover', handleOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', handleLeave);
    return () => {
      cancelAnimationFrame(frame);
      [...tilts.keys()].forEach(clearCard);
      document.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerover', handleOver);
      document.documentElement.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  const handleBackToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <>
      <div className="backdrop" aria-hidden="true">
        <span className="blob blob-indigo" />
        <span className="blob blob-violet" />
        <span className="blob blob-blue" />
        <span className="blob blob-low" />
        {particles.map((particle, index) => (
          <span
            key={index}
            className="particle"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              opacity: particle.opacity,
              animationDuration: particle.duration,
              animationDelay: particle.delay,
            }}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={handleBackToTop}
        className={`brand-gradient back-to-top ${showBackToTop ? 'is-shown' : ''}`}
        aria-label="Scroll back to top of the page"
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
      </button>

      <div ref={ringRef} className="cursor-ring" aria-hidden="true" data-testid="cursor-ring" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
