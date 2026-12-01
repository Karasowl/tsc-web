'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import QuoteForm from './QuoteForm';

/**
 * Panel del formulario. Lo abre cualquier elemento con data-quote, o llegar con
 * #cotizacion desde un vínculo del anuncio. Cerrarlo no borra lo escrito, y el
 * botón atrás del celular solo lo cierra. Sin JavaScript, los enlaces bajan al
 * formulario fijo (#cotizacion).
 */
export default function QuoteSheet({ landing, heading }: { landing: string; heading: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pushed = useRef(false);
  const [site, setSite] = useState<string | undefined>();
  const [times, setTimes] = useState(0);

  const open = useCallback((servicio?: string) => {
    if (!dialog.current || dialog.current.open) return;
    setSite(servicio);
    setTimes((n) => n + 1);
    dialog.current.showModal();
    window.history.pushState({ panel: true }, '');
    pushed.current = true;
  }, []);

  // Cierra y saca del historial la entrada que se puso al abrir.
  const close = () => {
    dialog.current?.close();
  };
  const onClose = () => {
    if (!pushed.current) return;
    pushed.current = false;
    window.history.back();
  };

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const trigger = (event.target as Element | null)?.closest<HTMLElement>('[data-quote]');
      if (!trigger) return;
      event.preventDefault();
      open(trigger.dataset.servicio);
    };
    const onBack = () => {
      if (!pushed.current) return;
      pushed.current = false;
      dialog.current?.close();
    };
    // La página revivida después de enviar vuelve con el panel abierto: se cierra.
    const onShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        pushed.current = false;
        dialog.current?.close();
      }
    };
    document.addEventListener('click', onClick);
    window.addEventListener('popstate', onBack);
    window.addEventListener('pageshow', onShow);
    if (window.location.hash === '#cotizacion') open();
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('popstate', onBack);
      window.removeEventListener('pageshow', onShow);
    };
  }, [open]);

  return (
    <dialog
      ref={dialog}
      className="aud-sheet"
      aria-label="Solicitar cotización"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) close();
      }}
    >
      {/* El foco inicial va al panel, no al botón de cerrar. */}
      <div className="aud-sheet-in" tabIndex={-1} autoFocus>
        <button type="button" className="aud-sheet-x" onClick={close} aria-label="Cerrar">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        </button>
        {times > 0 && <QuoteForm landing={landing} heading={heading} initialSite={site} pickedAt={times} />}
      </div>
    </dialog>
  );
}
