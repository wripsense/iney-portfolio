'use client';

import { useLang } from './LangContext';

interface ArchiveProps {
  onOpen: (key: string) => void;
}

const CARDS = [
  { cls: 'arch-c1', idx: '01', ru: 'Визуальный тест',     en: 'Visual test',     tag: 'motion draft'   },
  { cls: 'arch-c2', idx: '02', ru: 'AI-кадр',             en: 'AI frame',        tag: 'ai frame'        },
  { cls: 'arch-c3', idx: '03', ru: 'Концепция',           en: 'Concept',         tag: 'concept'         },
  { cls: 'arch-c4', idx: '04', ru: 'Motion-набросок',     en: 'Motion draft',    tag: 'motion'          },
  { cls: 'arch-c5', idx: '05', ru: 'Монтажный фрагмент',  en: 'Edit fragment',   tag: 'edit fragment'   },
  { cls: 'arch-c6', idx: '06', ru: 'Визуальный тест',     en: 'Visual test',     tag: 'visual test'     },
];

export default function Archive({ onOpen }: ArchiveProps) {
  const { t } = useLang();

  return (
    <section id="archive" className="sect">
      <div className="rv">
        <div className="sect-label">{t('02 / Архив', '02 / Archive')}</div>
        <h2 className="sect-h">{t('Архив / эксперименты', 'Archive / Experiments')}</h2>
        <p className="sect-p">
          {t(
            'Визуальные тесты, монтажные фрагменты, AI-кадры, motion-наброски и идеи, которые собирают мой визуальный язык.',
            'Visual tests, editing fragments, AI frames, motion drafts and ideas that build my visual language.'
          )}
        </p>
      </div>

      <div className="archive-wrap rv rv1">
        <div className="arch-grid">
          {CARDS.map(({ cls, idx, ru, en, tag }) => (
            <div
              key={idx}
              className={`arch-c ${cls}`}
              onClick={() => onOpen('exp')}
            >
              <div className="arch-placeholder" />
              <div className="arch-top">
                <div className="arch-idx">{idx}</div>
              </div>
              <div className="arch-inner">
                <div className="arch-type">{t(ru, en)}</div>
                <div className="arch-tag">{tag}</div>
              </div>
              <div className="arch-bar" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
