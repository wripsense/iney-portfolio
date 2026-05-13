'use client';

import { useLang } from './LangContext';

const SKILLS = [
  'Figma', 'CapCut', 'English B2', 'Social Media Marketing',
  'Reels Production', 'AI Production', 'Visual Strategy',
  'Content System', 'Editing', 'Shooting',
];

export default function Skills() {
  const { t } = useLang();

  return (
    <section id="skills" className="sect">
      <div className="sect-label rv">{t('04 / Навыки', '04 / Skills')}</div>
      <div className="skills-head rv rv1">
        <h2 className="sect-h">{t('Навыки', 'Skills')}</h2>
      </div>
      <div className="skills-grid rv rv2">
        {SKILLS.map((skill) => (
          <div key={skill} className="skill-brick">{skill}</div>
        ))}
      </div>
    </section>
  );
}
