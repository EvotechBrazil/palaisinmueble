import { Suspense, useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrthographicCamera } from "@react-three/drei";
import { scenes } from "./scenes";
import type { SceneId } from "./scenes/types";
import { CeilingToggle, Effects, Lighting, SoftShadows } from "./stage";

/** Planta humanizada: a própria cena 3D vista de cima, sem forro. Nenhuma medida é desenhada. */
export default function PlanView({ scene }: { scene: SceneId }) {
  const spec = scenes[scene];
  if (!spec.plan) return null;
  const { center } = spec.plan;
  return (
    <Canvas shadows dpr={[1, 2]} frameloop="demand" gl={{ antialias: false }}>
      <color attach="background" args={["#14120f"]} />
      <OrthographicCamera makeDefault position={[center[0], 40, center[1]]} near={1} far={200} up={[0, 0, -1]} />
      <Suspense fallback={null}>
        <Fit scene={scene} />
        <SoftShadows />
        <Lighting exterior={false} />
        <spec.Component />
        <CeilingToggle enabled />
        <Effects exterior={false} />
      </Suspense>
    </Canvas>
  );
}

function Fit({ scene }: { scene: SceneId }) {
  const spec = scenes[scene];
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    if (!spec.plan || !("zoom" in camera)) return;
    const [w, d] = spec.plan.size;
    const [cx, cz] = spec.plan.center;
    camera.position.set(cx, 40, cz);
    camera.lookAt(cx, 0, cz);
    camera.zoom = Math.min(size.width / w, size.height / d);
    camera.updateProjectionMatrix();
    // Alguns quadros para as sombras e o ambiente assentarem.
    let frames = 0;
    const tick = () => {
      invalidate();
      frames += 1;
      if (frames < 6) window.requestAnimationFrame(tick);
    };
    tick();
  }, [camera, invalidate, size, spec.plan]);
  return null;
}
