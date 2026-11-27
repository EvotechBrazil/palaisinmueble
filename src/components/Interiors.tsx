import { useRef, useState } from "react";
import { visitas, enderecoDaVisita } from "../content/visitas";

export function Interiors() {
  const [index, setIndex] = useState(() => {
    const scene = new URLSearchParams(window.location.search).get("ambiente");
    return Math.max(0, visitas.findIndex((entry) => entry.cena === scene));
  });
  const [view, setView] = useState(0);
  const lightbox = useRef<HTMLDialogElement>(null);
  const visit = visitas[index];
  const image = visit.vistas[view];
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
              <img key={image.imagem} src={image.imagem} alt={image.descricao} loading="lazy" className={image.nome.includes("Planta") ? "contain" : undefined} />}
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
      <dialog className="image-dialog" ref={lightbox} aria-labelledby="large-view" data-lenis-prevent>
        <div className="image-toolbar"><h3 id="large-view">{visit.nome} · {image.nome}</h3><button type="button" onClick={() => lightbox.current?.close()}>Fechar</button></div>
        <img src={image.imagem} alt={image.descricao} loading="lazy" />
      </dialog>
    </section>
  );
}
