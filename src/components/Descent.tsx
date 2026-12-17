import { TowerDayFilm } from "./TowerDayFilm";
import { enderecoDaVisita } from "../content/visitas";
import { useEffect, useRef, type RefObject } from "react";
import { brand, towerDawnPoster, type Floor } from "../content/tower";

type DescentProps = {
  visible: boolean;
  progress: number;
  floor: Floor;
  floors: Floor[];
  reduced: boolean;
  onSeek: (progress: number) => void;
  stageRef: RefObject<HTMLDivElement | null>;
};

export function Descent({ visible, progress, floor, floors, reduced, onSeek, stageRef }: DescentProps) {
  if (reduced) {
    return (
      <div className="stage stage-static" ref={stageRef}>
        <header className="opening opening-static">
          <h1>{brand.name}</h1>
          <p>{brand.place}</p>
          <TowerDayFilm />
        </header>
        <div className="stack">
          {floors.map((item) => (
            <Plate key={`${item.id}-${item.from}`} floor={item} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="stage stage-film"
      data-cover={floor.id === "coroa"}
      ref={stageRef}
      style={{ ["--p" as string]: String(progress) }}
    >
      <nav className="floor-nav" aria-label="Ambientes da torre">
        {floors
          .filter((item) => item.id !== "ponte")
          .map((item) => (
            <button
              key={item.id}
              type="button"
              aria-current={item.id === floor.id ? "true" : undefined}
              onClick={() => onSeek((item.from + item.to) / 2)}
            >
              {item.name}
            </button>
          ))}
      </nav>
      <div className="shaft">
        {visible ? <FilmStack progress={progress} floors={floors} /> :
          <img className="facade" src={floor.image} alt={floor.imageAlt} loading="lazy" />}
      </div>
      {floor.id === "coroa" ? (
        <div className="tower-opening">
          <p>Ciudad del Este <span>/</span> Paraguai</p>
          <h1>Palais<br /><em>Tower</em></h1>
          <TowerDayFilm />
          <a className="film-link" href="#plantas">Visitar os ambientes <span aria-hidden="true">↗</span></a>
        </div>
      ) : null}
      <p className="visually-hidden" aria-live="polite">
        {floor.name}
      </p>
      {floor.scene && (
        <a className="explore-button" href={enderecoDaVisita(floor.scene)}>
          {floor.scene === "torre" ? "Explorar a torre em 3D" : floor.scene === "apartamento" ? "Entrar na residência" : "Visitar o ambiente"}
          <span>{floor.scene === "torre" ? "Fachada e percurso exterior" : "Planta e visita em 3D"}</span>
        </a>
      )}
      <div className="meter" aria-hidden="true">
        <span />
      </div>
    </div>
  );
}

function layerAlpha(progress: number, item: Floor, index: number, total: number) {
  const fade = 0.04;
  // O hall começa a aparecer quando a câmera alcança os arcos.
  const entranceBlend = 0.009;
  const fadeIn = item.id === "terreo" ? entranceBlend : fade;
  const fadeOut = item.id === "coroa" ? entranceBlend : fade;
  const fadeInStart = index === 0 ? -1 : item.from - fadeIn;
  const fadeInEnd = index === 0 ? item.from : item.from + fadeIn;
  if (index === total - 1 && progress >= item.from + fade) return 1;
  const fadeOutStart = item.to - fadeOut;
  const fadeOutEnd = index === total - 1 ? item.to : item.to + fadeOut;
  if (progress <= fadeInStart || progress >= fadeOutEnd) return 0;
  if (progress < fadeInEnd) return (progress - fadeInStart) / Math.max(0.001, fadeInEnd - fadeInStart);
  if (progress > fadeOutStart) return (fadeOutEnd - progress) / Math.max(0.001, fadeOutEnd - fadeOutStart);
  return 1;
}

function FilmStack({ progress, floors }: { progress: number; floors: Floor[] }) {
  const coverBlend = 0.012;
  if (progress === 0) {
    return (
      <picture>
        <source type="image/avif" srcSet="/brand/capa-desktop.avif" />
        <img className="facade" src={floors[0].image} alt={floors[0].imageAlt} fetchPriority="high" />
      </picture>
    );
  }

  return (
    <>
      {progress < coverBlend && <img className="facade" src="/brand/capa-desktop.avif" alt="" />}
      {floors.map((item, index) =>
        item.video && progress >= item.from - 0.05 && progress <= item.to + 0.04 ? (
          <FilmLayer key={item.id} floor={item} src={item.video}
            position={Math.max(0, Math.min(1, (progress - item.from) / (item.to - item.from)))}
            opacity={layerAlpha(progress, item, index, floors.length) * (index === 0 ? Math.min(1, progress / coverBlend) : 1)} />
        ) : null,
      )}
    </>
  );
}

function FilmLayer({ floor, src, position, opacity }: {
  floor: Floor; src: string; position: number; opacity: number;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  function seek() {
    const video = ref.current;
    if (!video || video.seeking || video.readyState < 2 || !Number.isFinite(video.duration)) return;
    const target = Math.max(0, Math.min(video.duration - 0.04, position * video.duration));
    if (Math.abs(video.currentTime - target) > 0.03) video.currentTime = target;
  }

  // Se a rolagem avançar durante a decodificação, seeked aplica a posição mais recente.
  useEffect(seek, [position]);
  return (
    <video ref={ref} className="facade film-layer" src={src} muted playsInline preload="auto"
      poster={floor.id === "coroa" ? towerDawnPoster : floor.image} style={{ opacity }} onLoadedData={seek} onSeeked={seek} />
  );
}

function Plate({
  floor,
  live = false,
  hideFigure = false,
}: {
  floor: Floor;
  live?: boolean;
  hideFigure?: boolean;
}) {
  return (
    <article className="plate" aria-live={live ? "polite" : undefined}>
      <h2>{floor.name}</h2>
      <p>{floor.text}</p>
      {floor.scene && <a href={enderecoDaVisita(floor.scene)}>Visitar {floor.name}</a>}
      {hideFigure ? null : (
        <figure>
          <img src={floor.image} alt={floor.imageAlt} loading={floor.from === 0 ? "eager" : "lazy"} />
          {floor.study ? <figcaption>Estudo de apresentação</figcaption> : null}
        </figure>
      )}
    </article>
  );
}
