import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useCompactNavigation } from "./useCompactNavigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

const LenisContext = createContext<Lenis | null>(null);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const compact = useCompactNavigation();
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || compact) return;

    const next = new Lenis({ autoRaf: false, anchors: true });
    next.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => {
      next.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(next);

    return () => {
      gsap.ticker.remove(tick);
      next.destroy();
      setLenis(null);
    };
  }, [compact]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

export function useLenis() {
  return useContext(LenisContext);
}
