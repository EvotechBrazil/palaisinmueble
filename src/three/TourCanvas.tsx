import { Suspense, useEffect, useMemo } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { scenes } from "./scenes";
import type { SceneId, TourKey } from "./scenes/types";
import { CeilingToggle, Effects, fitFov, Lighting, SoftShadows } from "./stage";

type TourCanvasProps = {
  scene: SceneId;
  progress: number;
  running: boolean;
  onReady?: () => void;
};

/** Tour 3D comandado pelo scroll. Uma só estratégia: o scroll define o ponto do percurso e a câmera o segue com amortecimento. */
export default function TourCanvas({ scene, progress, running, onReady }: TourCanvasProps) {
  const spec = scenes[scene];
  const tour = spec.tour;
  if (!tour) return null;
  return (
    <Canvas
      shadows
      dpr={[1, 1.6]}
      frameloop={running ? "demand" : "never"}
      camera={{ fov: 40, near: 0.05, far: 3000, position: tour[0].pos }}
      gl={{ antialias: false, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#0d0f14"]} />
      <Suspense fallback={null}>
        <SoftShadows />
        <Lighting exterior={false} />
        <spec.Component />
        <CeilingToggle enabled />
        <TourRig tour={tour} progress={progress} running={running} />
        <Effects exterior={false} light />
        <TourReady onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}

function TourReady({ onReady }: { onReady?: () => void }) {
  useEffect(() => { onReady?.(); }, [onReady]);
  return null;
}

function smooth(value: number) {
  return value * value * (3 - 2 * value);
}

function TourRig({ tour, progress, running }: { tour: TourKey[]; progress: number; running: boolean }) {
  const camera = useThree((state) => state.camera) as THREE.PerspectiveCamera;
  const size = useThree((state) => state.size);
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => { if (running) invalidate(); }, [progress, running, invalidate]);
  const curves = useMemo(
    () => ({
      pos: new THREE.CatmullRomCurve3(tour.map((key) => new THREE.Vector3(...key.pos)), false, "centripetal"),
      look: new THREE.CatmullRomCurve3(tour.map((key) => new THREE.Vector3(...key.look)), false, "centripetal"),
    }),
    [tour],
  );
  const targetLook = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const p = Math.min(1, Math.max(0, progress));
    let index = 0;
    while (index < tour.length - 2 && p > tour[index + 1].t) index += 1;
    const a = tour[index];
    const b = tour[index + 1];
    // A curva de suavização zera a velocidade em cada ponto: a câmera desacelera nos ambientes.
    const local = smooth(Math.min(1, Math.max(0, (p - a.t) / Math.max(0.0001, b.t - a.t))));
    const u = (index + local) / (tour.length - 1);
    curves.pos.getPoint(u, camera.position);
    curves.look.getPoint(u, targetLook);
    camera.lookAt(targetLook);

    const eye = 1 - smooth(Math.min(1, Math.max(0, (camera.position.y - 2.2) / 4)));
    const aspect = size.width / Math.max(1, size.height);
    const eyeFov = fitFov(aspect, 78, 54);
    const topFov = fitFov(aspect, 44, 34);
    const fov = topFov + (eyeFov - topFov) * eye;
    if (Math.abs(camera.fov - fov) > 0.05) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  });

  return null;
}
