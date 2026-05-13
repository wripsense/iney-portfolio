'use client';

import { useLang } from './LangContext';

export default function Nav() {
  const { lang, setLang, t } = useLang();

  return (
    <nav className="iney-nav">
      <a href="#" className="nav-logo">INEY</a>
      <div className="nav-right">
        <ul className="nav-links">
          <li><a href="#works">{t('Работы', 'Works')}</a></li>
          <li><a href="#archive">{t('Архив', 'Archive')}</a></li>
          <li><a href="#process">{t('Процесс', 'Process')}</a></li>
          <li><a href="#skills">{t('Навыки', 'Skills')}</a></li>
          <li><a href="#contact">{t('Связь', 'Contact')}</a></li>
        </ul>
        <div className="lang-wrap">
          <button
            className={`lang-btn${lang === 'ru' ? ' on' : ''}`}
            onClick={() => setLang('ru')}
          >RU</button>
          <span className="lang-sep">/</span>
          <button
            className={`lang-btn${lang === 'en' ? ' on' : ''}`}
            onClick={() => setLang('en')}
          >EN</button>
        </div>
      </div>
    </nav>
  );
}
