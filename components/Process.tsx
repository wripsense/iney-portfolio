'use client';

import { useLang } from './LangContext';

const STEPS = [
  { n: '01', ru: 'Брифинг',             en: 'Briefing',            descRu: 'Вводные, задача, ограничения',       descEn: 'Inputs, task, constraints'          },
  { n: '02', ru: 'Смысл',               en: 'Meaning',             descRu: 'Кто, зачем, для кого',              descEn: 'Who, why, for whom'                 },
  { n: '03', ru: 'Образ',               en: 'Image',               descRu: 'Визуальная идентичность',           descEn: 'Visual identity'                    },
  { n: '04', ru: 'Система',             en: 'System',              descRu: 'Контент-архитектура',               descEn: 'Content architecture'               },
  { n: '05', ru: 'Съёмка / генерация',  en: 'Shooting / generation', descRu: 'Real + AI production',            descEn: 'Real + AI production'               },
  { n: '06', ru: 'Монтаж / публикация', en: 'Editing / publishing', descRu: 'Финальная сборка и дистрибуция',  descEn: 'Final assembly and distribution'    },
];

export default function Process() {
  const { t } = useLang();

  return (
    <section id="process" className="sect">
      <div className="sect-label rv">{t('03 / Процесс', '03 / Process')}</div>
      <div className="proc-wrap">
        <div className="rv">
          <h2 className="sect-h" style={{ marginBottom: '1.5rem' }}>{t('Процесс', 'Process')}</h2>
          <p className="proc-desc">
            {t(
              'Я начинаю не с монтажа, а с брифинга и смысла: кто перед нами, какую задачу решаем, какой образ собираем и почему зрителю должно быть не всё равно.',
              'I do not start with editing. I start with briefing and meaning: who we are working with, what task we solve, what image we build, and why the viewer should care.'
            )}
          </p>
        </div>
        <div className="proc-path rv rv2">
          <div className="proc-vert-line" />
          {STEPS.map(({ n, ru, en, descRu, descEn }) => (
            <div key={n} className="proc-step">
              <div className="proc-node" />
              <span className="proc-n">{n}</span>
              <span className="proc-name">{t(ru, en)}</span>
              <span className="proc-step-desc">{t(descRu, descEn)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
