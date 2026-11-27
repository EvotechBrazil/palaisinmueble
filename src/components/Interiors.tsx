import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { interiors, interiorsCopy, stepAt, type Interior } from "../content/interiors";
import { useLenis } from "../shell/SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

const TourCanvas = lazy(() => import("../three/TourCanvas"));
const PlanView = lazy(() => import("../three/PlanView"));

export function Interiors({ webgl }: { webgl: boolean }) {
  if (!webgl) return null;
  return (
    <section className="interiors" aria-labelledby="interiors-title">
      <header className="interiors-head">
        <p className="interiors-kicker">{interiorsCopy.kicker}</p>
        <h2 id="interiors-title">{interiorsCopy.title}</h2>
        <p>{interiorsCopy.text}</p>
        <p className="interiors-note">{interiorsCopy.note}</p>
      </header>
      {interiors.map((item) => (
        <Tour key={item.scene} item={item} />
      ))}
    </section>
  );
}

function Tour({ item }: { item: Interior }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progress = useRef(0);
  const frame = useRef(0);
  const [value, setValue] = useState(0);
  const [rawValue, setRawValue] = useState(0);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [plan, setPlan] = useState(false);

  // Monta o 3D só perto da tela e desmonta longe dela: um contexto WebGL por vez.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const nearObserver = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: "120% 0px" });
    const visibleObserver = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    nearObserver.observe(track);
    visibleObserver.observe(track);
    return () => {
      nearObserver.disconnect();
      visibleObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!near) setReady(false);
  }, [near]);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const trigger = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        // Com abertura em vídeo, o 3D só começa a andar depois dela.
        const share = item.intro?.share ?? 0;
        progress.current = share ? Math.max(0, (self.progress - share) / (1 - share)) : self.progress;
        const raw = self.progress;
        if (frame.current) return;
        frame.current = window.requestAnimationFrame(() => {
          frame.current = 0;
          setValue(progress.current);
          setRawValue(raw);
        });
      },
    });
    return () => {
      if (frame.current) window.cancelAnimationFrame(frame.current);
      trigger.kill();
    };
  }, []);

  const step = stepAt(item.steps, value);
  const intro = item.intro;
  const introLocal = intro ? Math.min(1, rawValue / intro.share) : 1;
  // O vídeo some nos últimos 25% da abertura, quando já está no enquadramento da maquete.
  const introAlpha = intro ? Math.min(1, Math.max(0, (1 - introLocal) / 0.25)) : 0;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !intro) return;
    const seek = () => {
      if (!Number.isFinite(video.duration) || video.duration <= 0) return;
      const target = Math.min(video.duration - 0.04, introLocal * video.duration);
      if (Math.abs(video.currentTime - target) > 0.03) video.currentTime = target;
    };
    if (video.readyState >= 1) seek();
    else video.addEventListener("loadedmetadata", seek, { once: true });
  }, [intro, introLocal]);
  const rooms = Array.from(new Set(item.steps.map((entry) => entry.room)));

  return (
    <div className="tour" ref={trackRef} style={{ height: `${item.length}vh` }}>
      <div className="tour-stage">
        {intro && near ? (
          <video
            ref={videoRef}
            className="tour-intro"
            src={intro.video}
            poster={intro.poster}
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            style={{ opacity: introAlpha }}
          />
        ) : null}
        <div className="tour-canvas" data-ready={ready ? "true" : "false"}>
          {near ? (
            <Suspense fallback={null}>
              <TourCanvas scene={item.scene} progress={progress} running={visible && !plan} onReady={() => setReady(true)} />
            </Suspense>
          ) : null}
        </div>
        <div className="tour-top">
          <h3>{item.title}</h3>
          <button type="button" className="tour-plan" onClick={() => setPlan(true)}>
            {interiorsCopy.plan}
          </button>
        </div>
        <ol className="tour-rooms" aria-label="Ambientes do percurso">
          {rooms.map((room) => (
            <li key={room} aria-current={room === step.room ? "step" : undefined}>
              {room}
            </li>
          ))}
        </ol>
        <p className="tour-line" aria-live="polite" key={step.line}>
          {step.line}
        </p>
        <div className="tour-meter" aria-hidden="true">
          <span style={{ transform: `scaleX(${rawValue})` }} />
        </div>
      </div>
      {plan ? <PlanPanel item={item} onClose={() => setPlan(false)} /> : null}
    </div>
  );
}

function PlanPanel({ item, onClose }: { item: Interior; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [focus, setFocus] = useState<number | null>(null);
  const focusArea = focus === null ? null : item.rooms[focus].area;
  const lenis = useLenis();
  useEffect(() => {
    lenis?.stop();
    return () => lenis?.start();
  }, [lenis]);
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.documentElement.classList.add("is-exploring");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("is-exploring");
      opener?.focus();
    };
  }, [onClose]);

  return (
    <div className="plan-panel" role="dialog" aria-modal="true" aria-label={`Planta: ${item.title}`}>
      <div className="plan-view">
        <Suspense fallback={<p className="plan-loading">Montando a planta…</p>}>
          <PlanView scene={item.scene} focus={focusArea} />
        </Suspense>
      </div>
      <aside className="plan-info">
        <button type="button" className="explorer-close" ref={closeRef} onClick={onClose}>
          {interiorsCopy.close}
        </button>
        <h3>{item.title}</h3>
        <h4>{interiorsCopy.roomsTitle}</h4>
        <p className="plan-hint">{interiorsCopy.roomsHint}</p>
        <ul>
          <li>
            <button type="button" className="plan-room" aria-pressed={focus === null} onClick={() => setFocus(null)}>
              {interiorsCopy.wholePlan}
            </button>
          </li>
          {item.rooms.map((room, index) => (
            <li key={room.name}>
              <button
                type="button"
                className="plan-room"
                aria-pressed={focus === index}
                onClick={() => setFocus(focus === index ? null : index)}
              >
                {room.name}
              </button>
            </li>
          ))}
        </ul>
        <p className="interiors-note">{interiorsCopy.note}</p>
      </aside>
    </div>
  );
}
