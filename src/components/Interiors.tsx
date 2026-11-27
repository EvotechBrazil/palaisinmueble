import { useRef, useState } from "react";
import { visitas, enderecoDaVisita } from "../content/visitas";

export function Interiors() {
  const [index, setIndex] = useState(() => {
    const scene = new URLSearchParams(window.location.search).get("ambiente");
    return Math.max(0, visitas.findIndex((entry) => entry.cena === scene));
  });
  const [view, setView] = useState(0);
  const lightbox = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<{x: number; y: number} | null>(null);
  const visit = visitas[index];
  const image = visit.vistas[view];
  const photos = visit.vistas.map((item, n) => item.video ? -1 : n).filter(n => n >= 0);
  const photoNumber = photos.indexOf(view);
  function step(direction: number) {
    setView(current => photos[(photos.indexOf(current) + direction + photos.length) % photos.length]);
  }
  const select = (next: number) => {
    setIndex(next);
    setView(0);
    const url = new URL(window.location.href);
    const scene = visitas[next].cena;
    url.searchParams.set("ambiente", scene);
    url.hash = "plantas";
    window.history.replaceState(window.history.state, "", url);
  };

  return (
    <section className="interiors" id="plantas" aria-labelledby="interiors-title">
      <div className="visit-gallery">
        <header className="visit-heading"><p>Por dentro da torre</p><h2 id="interiors-title">Os ambientes</h2></header>
        <nav className="visit-tabs" aria-label="Escolher espaço">
          {visitas.map((entry, n) => <button key={entry.nome} type="button" aria-pressed={index === n} onClick={() => select(n)}>{entry.nome}</button>)}
        </nav>
        <div className="visit-spread">
          <figure>
            {image.video ? <video key={image.video} controls playsInline muted preload="metadata" poster={image.imagem} aria-label={image.descricao} src={image.video} /> :
              <img key={image.imagem} src={image.imagem} alt={image.descricao} loading="lazy" fetchPriority="low" className={image.nome.includes("Planta") ? "contain" : undefined} />}
            {!image.video ? <button className="enlarge" type="button" onClick={() => lightbox.current?.showModal()} aria-label={`Ampliar vista: ${image.nome}`}>Ampliar <span aria-hidden="true">⤢</span></button> : null}
            <figcaption className="visit-views" aria-label="Vistas disponíveis">
              {visit.vistas.map((v, n) => <button key={v.nome} type="button" aria-pressed={n === view} onClick={() => setView(n)}>{v.nome}</button>)}
            </figcaption>
          </figure>
          <div className="visit-copy">
            <h3>{visit.titulo}</h3><p>{visit.descricao}</p>
            <a href={enderecoDaVisita(visit.cena)} className="visit-action">
              {visit.cena === "apartamento" ? "Entrar na residência" : visit.cena === "torre" ? "Explorar a torre em 3D" : "Visitar o ambiente"} <span aria-hidden="true">↗</span>
            </a>
            <small>Estudo conceitual · Imagens ilustrativas</small>
          </div>
        </div>
      </div>
      <dialog className="image-dialog" ref={lightbox} aria-labelledby="large-view"
        onKeyDown={event => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          step(event.key === "ArrowLeft" ? -1 : 1);
        }}>
        <div className="image-toolbar">
          <h3 id="large-view" aria-live="polite">{visit.nome} · {image.nome} <small>{photoNumber + 1} / {photos.length}</small></h3>
          <button type="button" onClick={() => lightbox.current?.close()}>Fechar</button>
        </div>
        <div className="image-slide">
          <img src={image.imagem} alt={image.descricao} loading="lazy"
            onTouchStart={event => {
              const t = event.touches[0];
              touchStart.current = event.touches.length === 1 ? {x: t.clientX, y: t.clientY} : null;
            }}
            onTouchCancel={() => { touchStart.current = null; }}
            onTouchEnd={event => {
              const start = touchStart.current;
              touchStart.current = null;
              if (!start || event.touches.length) return;
              const dx = event.changedTouches[0].clientX - start.x;
              const dy = event.changedTouches[0].clientY - start.y;
              if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
            }} />
          {photos.length > 1 && <>
            <button type="button" className="photo-prev" aria-label="Foto anterior" onClick={() => step(-1)}>‹</button>
            <button type="button" className="photo-next" aria-label="Próxima foto" onClick={() => step(1)}>›</button>
          </>}
        </div>
      </dialog>
    </section>
  );
}
