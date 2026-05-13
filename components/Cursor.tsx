'use client';

import { useEffect } from 'react';

export default function Cursor() {
  useEffect(() => {
    const dot  = document.getElementById('cur-dot');
    const ring = document.getElementById('cur-ring');
    if (!dot || !ring) return;

    const isTouch = window.matchMedia('(hover:none),(pointer:coarse)').matches;
    if (isTouch) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx, ry = my;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top  = my + 'px';
    };
    document.addEventListener('mousemove', onMove, { passive: true });

    let rafId: number;
    const animRing = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx.toFixed(2) + 'px';
      ring.style.top  = ry.toFixed(2) + 'px';
      rafId = requestAnimationFrame(animRing);
    };
    rafId = requestAnimationFrame(animRing);

    const selector = 'a, button, .menu-item, .case, .arch-c, .skill-brick, .reel-device, .clink';
    const addHover = (el: Element) => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cur-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cur-hover'));
    };
    document.querySelectorAll(selector).forEach(addHover);

    // MutationObserver in case dynamic elements appear
    const obs = new MutationObserver(() => {
      document.querySelectorAll(selector).forEach(addHover);
    });
    obs.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
      obs.disconnect();
    };
  }, []);

  return (
    <>
      <div id="cur-dot" aria-hidden="true" />
      <div id="cur-ring" aria-hidden="true" />
    </>
  );
}
