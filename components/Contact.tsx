'use client';

import { useLang } from './LangContext';

const LINKS = [
  { handle: '@iney.online',          platform: 'Instagram', href: 'https://instagram.com/iney.online'   },
  { handle: '@deniswework',          platform: 'Telegram',  href: 'https://t.me/deniswework'            },
  { handle: 'iney.online@gmail.com', platform: 'Email',     href: 'mailto:iney.online@gmail.com'        },
];

export default function Contact() {
  const { t } = useLang();

  return (
    <section id="contact" className="sect">
      <div className="sect-label rv">{t('05 / Начать', '05 / Start')}</div>
      <div className="contact-grid">
        <div className="rv rv1">
          <h2 className="sect-h" style={{ marginBottom: '1.5rem' }}>{t('Начать', 'Start')}</h2>
          <p className="contact-intro">
            {t(
              'Если тебе нужен не просто ролик, а визуальный образ, контент-система или рекламный материал, который работает на восприятие — напиши мне.',
              'If you need more than just a video — a visual identity, content system or advertising asset that shapes perception — contact me.'
            )}
          </p>
        </div>
        <div className="contact-links rv rv2">
          {LINKS.map(({ handle, platform, href }) => (
            <a
              key={platform}
              href={href}
              className="clink"
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
            >
              <span className="clink-ch">{handle}</span>
              <span className="clink-plat">{platform}</span>
              <span className="clink-arr">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
