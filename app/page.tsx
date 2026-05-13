'use client';

import { useState } from 'react';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import Works from '../components/Works';
import Archive from '../components/Archive';
import Process from '../components/Process';
import Skills from '../components/Skills';
import Contact from '../components/Contact';
import Modal from '../components/Modal';

function Divider() {
  return <div className="iney-div" />;
}

export default function Home() {
  const [modalKey, setModalKey] = useState<string | null>(null);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Divider />
        <Works onOpen={setModalKey} />
        <Divider />
        <Archive onOpen={setModalKey} />
        <Divider />
        <Process />
        <Divider />
        <Skills />
        <Divider />
        <Contact />
      </main>
      <footer className="iney-footer">
        <span className="f-copy">© 2026 INEY — Denis Matlakh</span>
        <span className="f-mark">
          Visual identity is not decoration.<span className="f-burg"> It is a system.</span>
        </span>
      </footer>
      <Modal videoKey={modalKey} onClose={() => setModalKey(null)} />
    </>
  );
}
