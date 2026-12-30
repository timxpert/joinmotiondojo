'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { VideoModal } from '../VideoModal';
import { MARKUP } from './bb3dMarkup';

/* The Black Belt page with the 3D phone. The markup is static; public/bb3d/app.js
   runs the phone, the video ring and the scroll effects. "Enrol now" buttons open
   the payment window (EnrolModal), and videos play in the site's video window. */

const THREE_SRC = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
const APP_SRC = '/bb3d/app.js?v=1';

type Start = (root: HTMLElement) => (() => void) | undefined;
type Playing = { url: string; title: string; portrait: boolean };

/** Adds a script once and resolves when it has loaded. */
function load(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const found = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (found) {
      if (found.dataset.ready === '1') return resolve();
      found.addEventListener('load', () => resolve(), { once: true });
      found.addEventListener('error', () => reject(new Error(src)), { once: true });
      return;
    }
    const tag = document.createElement('script');
    tag.src = src;
    tag.async = true;
    tag.addEventListener(
      'load',
      () => {
        tag.dataset.ready = '1';
        resolve();
      },
      { once: true },
    );
    tag.addEventListener('error', () => reject(new Error(src)), { once: true });
    document.head.appendChild(tag);
  });
}

export function Page3D() {
  const root = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState<Playing | null>(null);
  const close = useCallback(() => setPlaying(null), []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let stop: (() => void) | undefined;
    let left = false;
    const w = window as unknown as { bb3dStart?: Start };

    // without three.js the page still works: the phone is simply left out
    load(THREE_SRC)
      .catch(() => undefined)
      .then(() => load(APP_SRC))
      .then(() => {
        if (!left && w.bb3dStart) stop = w.bb3dStart(el) || undefined;
      })
      .catch(() => undefined);

    const onClick = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (!t || e.defaultPrevented) return;
      if (t.closest('[data-enrol]')) {
        e.preventDefault();
        window.dispatchEvent(new Event('md:enrol'));
        return;
      }
      const v = t.closest<HTMLElement>('[data-video]');
      if (v) {
        e.preventDefault();
        setPlaying({ url: v.dataset.video || '', title: v.dataset.title || 'Video', portrait: v.dataset.portrait === '1' });
      }
    };
    el.addEventListener('click', onClick);

    return () => {
      left = true;
      el.removeEventListener('click', onClick);
      if (stop) stop();
    };
  }, []);

  return (
    <>
      <div ref={root} className="bb3d" dangerouslySetInnerHTML={{ __html: MARKUP }} />
      {playing && <VideoModal url={playing.url} title={playing.title} portrait={playing.portrait} onClose={close} />}
    </>
  );
}
