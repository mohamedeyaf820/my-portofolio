import { useEffect, useLayoutEffect, useState, type RefObject } from 'react';

/** Les ancres suivies pendant la lecture, dans l'ordre de la page. */
const ANCHORS = ['recherche', 'parcours', 'competences', 'projets', 'trustfund', 'samm', 'mushafplus', 'al-kamil', 'contact'];

/** L'ancre la plus précise sous les yeux du lecteur, ou '' dans l'ouverture. */
export function useReading() {
  const [here, setHere] = useState('');

  useEffect(() => {
    const inView = new Set<string>();
    const update = () => {
      const page = document.documentElement;
      const atEnd = scrollY > 0 && scrollY + innerHeight >= page.scrollHeight - 2;
      setHere(atEnd ? 'contact' : (ANCHORS.filter((id) => inView.has(id)).pop() ?? ''));
    };
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const e of entries) inView[e.isIntersecting ? 'add' : 'delete'](e.target.id);
        update();
      },
      { rootMargin: '-40% 0px -59% 0px' },
    );
    for (const id of ANCHORS) watcher.observe(document.getElementById(id)!);
    addEventListener('scrollend', update); // le contact, trop court pour atteindre le milieu de l'écran
    return () => {
      watcher.disconnect();
      removeEventListener('scrollend', update);
    };
  }, []);

  return here;
}

/** Donne au CSS la hauteur réelle de l'en-tête fixe ; s'il prendrait trop de place (texte agrandi, écran bas), il défile. */
export function useStickyHeader(header: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const el = header.current!;
    const bar = el.querySelector<HTMLElement>('.bar')!;
    const measure = () => {
      const { height } = (getComputedStyle(el).display === 'contents' ? bar : el).getBoundingClientRect();
      const fits = height < innerHeight * 0.17;
      root.classList.toggle('loose', !fits);
      root.style.setProperty('--head', `${fits ? Math.ceil(height) : 0}px`);
    };
    measure();
    const watcher = new ResizeObserver(measure);
    watcher.observe(bar);
    addEventListener('resize', measure);
    return () => {
      watcher.disconnect();
      removeEventListener('resize', measure);
    };
  }, [header]);
}
