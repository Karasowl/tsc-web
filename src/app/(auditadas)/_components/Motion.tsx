'use client';

import { useEffect } from 'react';
import { BOARD_CELLS, BOARD_PHRASES } from '../_lib/content';

/**
 * Movimiento de la página, sin librerías para que cargue rápido:
 * - marca con la clase "in" lo que entra a la pantalla (los volteos son CSS),
 * - hace correr el tablero de fichas del encabezado,
 * - avisa cuando la página ya se movió, para darle fondo a la barra superior fija de
 *   escritorio y que no se encime en los textos.
 */
export default function Motion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.aud');
    if (!root) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timeouts: number[] = [];
    let interval: number | undefined;
    let observer: IntersectionObserver | undefined;

    const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-in]'));
    if (reduce || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('in'));
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('in');
            observer?.unobserve(entry.target);
          });
        },
        { threshold: 0.06, rootMargin: '0px 0px 6% 0px' },
      );
      targets.forEach((el) => observer?.observe(el));
    }

    const cells = Array.from(root.querySelectorAll<HTMLElement>('[data-board] [data-cell]'));
    if (!reduce && cells.length) {
      let index = 0;
      const show = (phrase: string) => {
        const chars = phrase.padEnd(BOARD_CELLS, ' ').slice(0, BOARD_CELLS).split('');
        cells.forEach((cell, i) => {
          const next = chars[i] === ' ' ? '' : chars[i];
          if (cell.textContent === next) return;
          timeouts.push(
            window.setTimeout(() => {
              cell.classList.add('flip');
              timeouts.push(
                window.setTimeout(() => {
                  cell.textContent = next;
                  cell.classList.toggle('blank', next === '');
                }, 140),
              );
              timeouts.push(window.setTimeout(() => cell.classList.remove('flip'), 300));
            }, i * 45),
          );
        });
      };
      interval = window.setInterval(() => {
        if (document.hidden) return;
        index = (index + 1) % BOARD_PHRASES.length;
        show(BOARD_PHRASES[index]);
      }, 2800);
    }

    const onScroll = () => {
      root.toggleAttribute('data-scrolled', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer?.disconnect();
      if (interval) window.clearInterval(interval);
      timeouts.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return null;
}
