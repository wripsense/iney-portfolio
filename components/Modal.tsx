'use client';

import { useEffect } from 'react';
import { useLang } from './LangContext';

interface ModalProps {
  videoKey: string | null;
  onClose: () => void;
}

const VIDEO_DATA: Record<string, { path: string; title: string }> = {
  mark: { path: '/videos/mark-reel-01.mp4, mark-reel-02.mp4', title: 'Mark — Basketball Creator Identity' },
  rage: { path: '/videos/rage-commercial.mp4',                 title: 'RAGE by VIRA — AI Commercial'      },
  exp:  { path: '/videos/experiment-01.mp4',                   title: 'Archive — Experiment 01'           },
};

export default function Modal({ videoKey, onClose }: ModalProps) {
  const { t } = useLang();
  const data = videoKey ? VIDEO_DATA[videoKey] : null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = videoKey ? 'hidden' : '';
  }, [videoKey]);

  return (
    <div
      className={`modal-ov${videoKey ? ' open' : ''}`}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal-box">
        <button className="modal-close" onClick={onClose}>
          <span>{t('Закрыть', 'Close')}</span> ✕
        </button>
        <div className="modal-vwrap">
          {/*
            TO ACTIVATE real video:
            {data && <video src={data.path} muted controls playsInline
              style={{ width:'100%', height:'100%', objectFit:'cover' }} />}
          */}
          <div className="modal-path">{data?.path ?? ''}</div>
          <div className="modal-sub">
            {t('Разместите MP4 по указанному пути', 'Place your MP4 at the indicated path')}
          </div>
        </div>
        <div className="modal-title">{data?.title ?? '—'}</div>
      </div>
    </div>
  );
}
