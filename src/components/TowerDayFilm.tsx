import { useEffect, useRef, useState } from "react";
import { towerDawnPoster, towerDayFilm } from "../content/tower";
import { enderecoDaVisita } from "../content/visitas";

export function TowerDayFilm() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const hall = enderecoDaVisita("entrada");

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  return (
    <>
      <button type="button" className="watch-tower-day" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        Ver um dia na torre <span aria-hidden="true">▷</span>
      </button>
      {open && (
        <dialog className="tower-day-dialog" ref={dialog} aria-label="Um dia na Palais Tower" onClose={() => setOpen(false)}>
          <div className="tower-day-toolbar">
            <strong>Um dia na torre</strong>
            <button type="button" autoFocus onClick={() => dialog.current?.close()}>Fechar</button>
          </div>
          <video autoPlay controls playsInline muted poster={towerDawnPoster}
            aria-label="A fachada do amanhecer ao anoitecer, com aproximação aos arcos da entrada"
            onEnded={() => {
              if (!dialog.current?.open) return;
              dialog.current.close();
              window.location.assign(hall);
            }}>
            <source media="(max-width: 760px), (pointer: coarse) and (max-width: 1024px)" src="/film/torre-dia-mobile.mp4" type="video/mp4" />
            <source src={towerDayFilm} type="video/mp4" />
          </video>
          <a className="tower-day-enter" href={hall}>Entrar no hall <span aria-hidden="true">↗</span></a>
        </dialog>
      )}
    </>
  );
}
