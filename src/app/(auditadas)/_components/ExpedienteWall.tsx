'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { DOCS, DOC_GROUPS, type DocGroup } from '../_lib/content';

const COLS = 5;
const GROUP_ORDER: DocGroup[] = ['empresa', 'mes', 'guardia', 'servicio'];

/**
 * El muro del expediente. Cada ficha es un papel que un auditor le pide al
 * proveedor de seguridad. Quien visita la página hace de auditor: toca una
 * ficha o deja que el tablero elija una al azar.
 */
export default function ExpedienteWall() {
  const [lit, setLit] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [cursor, setCursor] = useState<number | null>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const lastPick = useRef<number | null>(null);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const pickRandom = useCallback(() => {
    clearTimers();
    let target = Math.floor(Math.random() * DOCS.length);
    if (target === lastPick.current) target = (target + 1) % DOCS.length;
    lastPick.current = target;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCursor(null);
      setActive(target);
      return;
    }

    // El punto rojo salta entre fichas antes de caer en la elegida.
    const hops = 9;
    setActive(null);
    for (let h = 0; h < hops; h += 1) {
      const at = h === hops - 1 ? target : Math.floor(Math.random() * DOCS.length);
      timers.current.push(window.setTimeout(() => setCursor(at), h * 110));
    }
    timers.current.push(
      window.setTimeout(() => {
        setCursor(null);
        setActive(target);
      }, hops * 110 + 80),
    );
  }, []);

  const choose = (index: number) => {
    clearTimers();
    setCursor(null);
    lastPick.current = index;
    setActive(index);
  };

  useEffect(() => {
    const wall = wallRef.current;
    if (!wall) return;

    const start = () => {
      setLit(true);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      timers.current.push(window.setTimeout(pickRandom, reduce ? 0 : 1300));
    };

    if (!('IntersectionObserver' in window)) {
      start();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          start();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(wall);
    return () => {
      observer.disconnect();
      clearTimers();
    };
  }, [pickRandom]);

  const doc = active === null ? null : DOCS[active];

  return (
    <div className="aud-exp">
      <div className="aud-exp-board">
        <div ref={wallRef} className={`aud-wall${lit ? ' lit' : ''}`}>
          {DOCS.map((item, i) => {
            const col = i % COLS;
            const row = Math.floor(i / COLS);
            const delay = Math.round(Math.hypot(col - 2, row - 1) * 120);
            const state = active === i ? ' is-active' : cursor === i ? ' is-cursor' : '';
            return (
              <button
                key={item.name}
                type="button"
                className={`aud-ficha tone-${item.group}${state}`}
                style={{ '--d': delay } as CSSProperties}
                aria-pressed={active === i}
                onClick={() => choose(i)}
              >
                <span className="aud-ficha-in">
                  <span className="aud-ficha-face aud-ficha-off" aria-hidden="true">
                    <span className="aud-ficha-num">{String(i + 1).padStart(2, '0')}</span>
                  </span>
                  <span className="aud-ficha-face aud-ficha-on">
                    <span className="aud-ficha-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="aud-ficha-name">{item.name}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="aud-exp-foot">
          <ul className="aud-legend">
            {GROUP_ORDER.map((group) => (
              <li key={group}>
                <span className={`aud-swatch tone-${group}`} aria-hidden="true" />
                {DOC_GROUPS[group].label}
              </li>
            ))}
          </ul>
          <button type="button" className="aud-btn aud-btn-line" onClick={pickRandom}>
            Pedir otro al azar
          </button>
        </div>
      </div>

      <div className="aud-panel" aria-live="polite">
        {doc ? (
          <div key={doc.name} className="aud-panel-in">
            <p className="aud-mono aud-panel-group">{DOC_GROUPS[doc.group].label}</p>
            <h3 className="aud-panel-name">{doc.name}</h3>
            <dl>
              <div>
                <dt>Quién lo pide</dt>
                <dd>{doc.asks}</dd>
              </div>
              <div>
                <dt>Qué le entrega TSC</dt>
                <dd>{doc.gives}</dd>
              </div>
              <div>
                <dt>Cuándo</dt>
                <dd>{DOC_GROUPS[doc.group].when}</dd>
              </div>
            </dl>
          </div>
        ) : (
          <p className="aud-panel-empty">
            {lit ? 'El auditor está eligiendo un papel.' : 'Toque una ficha para ver quién pide ese papel.'}
          </p>
        )}
      </div>
    </div>
  );
}
