'use client';

import { useLang } from './LangContext';

interface WorksProps {
  onOpen: (key: string) => void;
}

export default function Works({ onOpen }: WorksProps) {
  const { t } = useLang();

  return (
    <section id="works" className="sect">
      <div className="works-head rv">
        <div className="sect-label">{t('01 / Избранные работы', '01 / Selected works')}</div>
        <h2 className="sect-h">{t('Избранные работы', 'Selected works')}</h2>
      </div>

      <div className="cases">

        {/* ── CASE 1: Mark ── */}
        <div className="case case-a rv rv1" onClick={() => onOpen('mark')}>
          <div className="case-vis">
            <div className="reel-devices">
              {['mark-reel-01.mp4', 'mark-reel-02.mp4'].map((file, i) => (
                <div
                  key={file}
                  className="reel-device"
                  style={i === 1 ? { marginTop: 36 } : undefined}
                >
                  <div className="reel-frame reel-ratio">
                    {/*
                      TO ACTIVATE:
                      <video src={`/videos/${file}`} muted loop playsInline
                        style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover' }} />
                    */}
                    <div className="reel-inner">
                      <div className="reel-play-btn">▶</div>
                      <div className="reel-vid-label">{file}</div>
                    </div>
                  </div>
                  <div className="reel-device-meta">Reel 0{i + 1}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="case-info">
            <div>
              <span className="case-num">01</span>
              <div className="case-cat">
                {t(
                  'Позиционирование / Reels / SMM / Съёмка / Монтаж',
                  'Positioning / Reels / SMM / Shooting / Editing'
                )}
              </div>
              <h3 className="case-title">Mark — Basketball Creator Identity</h3>
              <p className="case-desc">
                {t(
                  'Полный цикл упаковки баскетболиста как медийного персонажа: позиционирование, рубрики, визуальный стиль, съёмка, монтаж и публикация Reels.',
                  'A full-cycle project for packaging a basketball player as a media personality: positioning, content categories, visual style, shooting, editing and Reels publishing.'
                )}
              </p>
            </div>
            <div>
              <div className="case-role">
                {t(
                  'Роль: стратегия, контент-система, съёмка, монтаж, выкладка.',
                  'Role: strategy, content system, shooting, editing, publishing.'
                )}
              </div>
              <div className="case-open">{t('Открыть кейс', 'View case')}</div>
            </div>
          </div>
        </div>

        {/* ── CASE 2: RAGE ── */}
        <div
          className="case case-b rv rv2"
          style={{ direction: 'rtl' }}
          onClick={() => onOpen('rage')}
        >
          <div className="case-vis" style={{ background: 'var(--blk)' }}>
            <div className="comm-wrap">
              <div className="comm-frame">
                {/*
                  TO ACTIVATE:
                  <video src="/videos/rage-commercial.mp4" muted loop playsInline
                    style={{ width:'100%', height:'100%', objectFit:'cover', filter:'saturate(0.2)', transition:'filter .6s' }} />
                */}
                <div className="comm-inner">
                  <div className="reel-play-btn" style={{ width: 48, height: 48, fontSize: 14 }}>▶</div>
                  <div className="comm-lbl">rage-commercial.mp4</div>
                  <div className="comm-hint">{t('нажмите для просмотра', 'click to open')}</div>
                </div>
              </div>
            </div>
          </div>
          <div className="case-info" style={{ direction: 'ltr' }}>
            <div>
              <span className="case-num">02</span>
              <div className="case-cat">
                {t(
                  'AI video / Рекламный ролик / Строительный бренд',
                  'AI video / Commercial / Construction brand'
                )}
              </div>
              <h3 className="case-title">RAGE by VIRA — AI Commercial</h3>
              <p className="case-desc">
                {t(
                  '10-секундный рекламный ролик для бренда строительной оснастки. Концепция построена на реалистичной бытовой сцене, эмоциональном сторителлинге и аккуратной интеграции продукта.',
                  'A 10-second AI-assisted commercial for a construction accessories brand. The concept is based on realistic everyday storytelling, emotional framing and subtle product integration.'
                )}
              </p>
            </div>
            <div>
              <div className="case-role">
                {t(
                  'Роль: AI-визуалы, монтаж, финальная сборка.',
                  'Role: AI visuals, editing, final assembly.'
                )}
              </div>
              <div className="case-open">{t('Открыть кейс', 'View case')}</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
