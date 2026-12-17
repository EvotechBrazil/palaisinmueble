import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { floorAt, floors } from "./content/tower";
import { useCompactNavigation } from "./shell/useCompactNavigation";
import { TowerDayFilm } from "./components/TowerDayFilm";
import { Descent } from "./components/Descent";
import { Interiors } from "./components/Interiors";
import { LocationBand } from "./components/LocationBand";
import { RequestForm } from "./components/RequestForm";
import { SiteHeader } from "./components/SiteHeader";

export function App() {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const compact = useCompactNavigation();
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [progress, setProgress] = useState(0);
  const [filmVisible, setFilmVisible] = useState(true);
  const floor = floorAt(progress);
  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    if (!section) return;
    const frame = requestAnimationFrame(() => section.scrollIntoView({ behavior: "instant" }));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useLayoutEffect(() => {
    if (reduced || compact) return;
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    function update() {
      frame = 0;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const range = Math.max(1, rect.height - window.innerHeight);
      setFilmVisible(rect.bottom > window.innerHeight * 0.25 && rect.top < window.innerHeight);
      setProgress(Math.max(0, Math.min(1, -rect.top / range)));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [compact, reduced]);

  function onSeek(target: number) {
    const track = trackRef.current;
    if (!track) return;
    const top = track.offsetTop + target * Math.max(0, track.offsetHeight - window.innerHeight);
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  }

  return (
    <>
      <SiteHeader />
      <main>
        <section id="topo" className={compact ? "mobile-cover" : "descent-track"} ref={trackRef}>
          {compact ? (
            <>
              <img className="mobile-cover-photo" src="/brand/fachada-mobile.webp" srcSet="/brand/fachada-mobile-480.webp 480w, /brand/fachada-mobile.webp 800w" sizes="100vw" alt="Fachada da Palais Tower ao entardecer" fetchPriority="high" width="800" height="1067" />
              <div className="mobile-cover-copy">
                <p>Ciudad del Este · Paraguai</p>
                <h1>Palais <em>Tower</em></h1>
                <div className="cover-actions">
                  <TowerDayFilm />
                  <a className="cover-primary" href="#plantas">Visitar os ambientes <span aria-hidden="true">↓</span></a>
                  <a href="/visita/?ambiente=torre">Explorar a torre em 3D <span aria-hidden="true">↗</span></a>
                </div>
              </div>
            </>
          ) : <Descent
            visible={filmVisible}
            progress={progress}
            floor={floor}
            floors={floors}
            reduced={reduced}
            onSeek={onSeek}
            stageRef={stageRef}
          />}
        </section>
        <Interiors />
        <LocationBand />
        <div id="pedido">
          <RequestForm />
        </div>
        <p className="colophon">
          Palais Tower · Ciudad del Este. Imagens, plantas e vistas ilustrativas.
        </p>
      </main>

    </>
  );
}
