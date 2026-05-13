'use client';

import { useEffect, useRef } from 'react';
import { useLang } from './LangContext';

export default function HeroPanel() {
  const panelRef = useRef<HTMLDivElement>(null);
  const { t } = useLang();

  useEffect(() => {
    const panel = panelRef.current;
    const hero  = document.getElementById('hero');
    if (!panel || !hero) return;

    const isTouch = window.matchMedia('(hover:none),(pointer:coarse)').matches;
    if (isTouch) return;

    let panX = 0, panY = 0, tX = 0, tY = 0;
    let inHero = false;
    let rafId: number;

    const onMove = (e: MouseEvent) => {
      const hr = hero.getBoundingClientRect();
      inHero = (
        e.clientY >= hr.top && e.clientY <= hr.bottom &&
        e.clientX >= hr.left && e.clientX <= hr.right
      );
      if (inHero) {
        tX = ((e.clientX - hr.left) / hr.width  - 0.5) * 22;
        tY = ((e.clientY - hr.top)  / hr.height - 0.5) * 18;
      } else {
        tX = 0; tY = 0;
      }
    };
    document.addEventListener('mousemove', onMove, { passive: true });

    const animate = () => {
      const speed = inHero ? 0.09 : 0.05;
      panX += (tX - panX) * speed;
      panY += (tY - panY) * speed;
      panel.style.transform =
        `translateY(-50%) translate(${panX.toFixed(2)}px,${panY.toFixed(2)}px)`;
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="hero-panel hi hi6" ref={panelRef} id="hero-panel">
      <div className="hero-panel-label">{t('Текущий статус', 'Current status')}</div>
      <div className="hero-panel-stat">
        <span className="hps-k">{t('Формат', 'Format')}</span>
        <span className="hps-v">Short-form / AI</span>
      </div>
      <div className="hero-panel-stat">
        <span className="hps-k">{t('База', 'Based')}</span>
        <span className="hps-v">{t('Питер — Москва', 'SPb — Moscow')}</span>
      </div>
      <div className="hero-panel-stat">
        <span className="hps-k">{t('Проектов', 'Projects')}</span>
        <span className="hps-v">2</span>
      </div>
      <div className="hero-panel-stat" style={{ borderBottom: 'none', paddingBottom: 0, marginTop: 4 }}>
        <div className="online-row">
          <div className="online-dot" />
          <span className="online-label">{t('ОНЛАЙН', 'ONLINE')}</span>
        </div>
      </div>
    </div>
  );
}
