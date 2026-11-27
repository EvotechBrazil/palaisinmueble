import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { floorAt, floors } from "./content/tower";
import { useSound } from "./audio/SoundProvider";
import { SoundProvider } from "./audio/SoundProvider";
import { useCompactNavigation } from "./shell/useCompactNavigation";
import { Descent } from "./components/Descent";
import { Interiors } from "./components/Interiors";
import { LocationBand } from "./components/LocationBand";
import { RequestForm } from "./components/RequestForm";
import { SiteHeader } from "./components/SiteHeader";
import { SmoothScroll, useLenis } from "./shell/SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

export function App() {
  return (
    <SmoothScroll>
      <SoundProvider>
        <Film />
      </SoundProvider>
    </SmoothScroll>
  );
}

function Film() {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const pending = useRef(0);
  const floorId = useRef(floors[0].id);
  const compact = useCompactNavigation();
  const lenis = useLenis();
  const sound = useSound();
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [progress, setProgress] = useState(0);
  const [floor, setFloor] = useState(floors[0]);
  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    if (!section) return;
    const frame = requestAnimationFrame(() => {
      if (lenis) { lenis.resize(); lenis.scrollTo(section, { immediate: true }); }
      else section.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, [lenis]);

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

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.7,
        onUpdate: (self) => {
          pending.current = self.progress;
          if (frame.current) return;
          frame.current = window.requestAnimationFrame(() => {
            frame.current = 0;
            const value = pending.current;
            const next = floorAt(value);
            setProgress(value);
            sound.setProgress(value, next.tone);
            if (next.id !== floorId.current) {
              floorId.current = next.id;
              setFloor(next);
            }
          });
        },
      });
    }, track);

    return () => {
      if (frame.current) window.cancelAnimationFrame(frame.current);
      ctx.revert();
    };
  }, [compact, reduced, sound]);

  function onSeek(target: number) {
    const track = trackRef.current;
    if (!track) return;
    const top = track.offsetTop + target * Math.max(0, track.offsetHeight - window.innerHeight);
    if (lenis && !reduced) lenis.scrollTo(top);
    else window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  }

  return (
    <>
      <SiteHeader />
      <main>
        <section id="topo" className={compact ? "mobile-cover" : "descent-track"} ref={trackRef}>
          {compact ? (
            <>
              <img className="mobile-cover-photo" src="/brand/fachada-mobile.webp" alt="Fachada da Palais Tower ao entardecer" fetchPriority="high" width="800" height="1067" />
              <div className="mobile-cover-copy">
                <p>Ciudad del Este · Paraguai</p>
                <h1>Palais <em>Tower</em></h1>
                <div className="cover-actions">
                  <a className="cover-primary" href="#plantas">Visitar os ambientes <span aria-hidden="true">↓</span></a>
                  <a href="/visita/?ambiente=torre">Explorar a torre em 3D <span aria-hidden="true">↗</span></a>
                </div>
              </div>
            </>
          ) : <Descent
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
