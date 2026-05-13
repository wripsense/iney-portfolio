'use client';

import { useEffect } from 'react';

const SECTIONS = ['works', 'archive', 'process', 'skills', 'contact'];

export default function BurgundyLine() {
  useEffect(() => {
    const nodeMap: Record<string, { node: HTMLElement; sect: HTMLElement }> = {};

    SECTIONS.forEach((id) => {
      const node = document.getElementById('node-' + id);
      const sect = document.getElementById(id);
      if (node && sect) nodeMap[id] = { node, sect };
    });

    const update = () => {
      const scrollY = window.scrollY;
      Object.keys(nodeMap).forEach((id) => {
        const { node, sect } = nodeMap[id];
        const rect = sect.getBoundingClientRect();
        node.style.top = (rect.top + scrollY - 5) + 'px';
        const visible = rect.top < window.innerHeight * 0.6 && rect.bottom > 0;
        node.classList.toggle('active', visible);
      });
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    setTimeout(update, 200);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <>
      <div className="b-line" aria-hidden="true" />
      {SECTIONS.map((id) => (
        <div key={id} className="b-node" id={`node-${id}`} aria-hidden="true" />
      ))}
    </>
  );
}
