import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrthographicCamera } from "@react-three/drei";
import { scenes } from "./scenes";
import type { SceneId } from "./scenes/types";
import { CeilingToggle, Effects, Lighting, SoftShadows } from "./stage";

/** Área de um ambiente na planta: [x0, z0, x1, z1], em metros da cena. */
export type PlanArea = [number, number, number, number];

/** Planta humanizada: a própria cena 3D vista de cima, sem forro. Nenhuma medida é desenhada. */
export default function PlanView({ scene, focus }: { scene: SceneId; focus?: PlanArea | null }) {
  const spec = scenes[scene];
  if (!spec.plan) return null;
  const { center } = spec.plan;
  return (
    <Canvas shadows dpr={[1, 2]} frameloop="demand" gl={{ antialias: false }}>
      <color attach="background" args={["#14120f"]} />
      <OrthographicCamera makeDefault position={[center[0], 40, center[1]]} near={1} far={200} up={[0, 0, -1]} />
      <Suspense fallback={null}>
        <Fit scene={scene} focus={focus ?? null} />
        <SoftShadows />
        <Lighting exterior={false} />
        <spec.Component />
        <CeilingToggle enabled />
        {focus ? <Outline area={focus} /> : null}
        <Effects exterior={false} />
      </Suspense>
    </Canvas>
  );
}

/** Menor lado do enquadramento de um ambiente, para não aproximar demais em faixas finas. */
const MIN_SPAN = 3.4;
const PAD = 1.2;

function Fit({ scene, focus }: { scene: SceneId; focus: PlanArea | null }) {
  const spec = scenes[scene];
  const camera = useThree((state) => state.camera) as THREE.OrthographicCamera;
  const size = useThree((state) => state.size);
  const invalidate = useThree((state) => state.invalidate);
  const target = useRef({ x: 0, z: 0, zoom: 1 });
  const placed = useRef(false);

  useEffect(() => {
    if (!spec.plan) return;
    let cx: number;
    let cz: number;
    let w: number;
    let d: number;
    if (focus) {
      cx = (focus[0] + focus[2]) / 2;
      cz = (focus[1] + focus[3]) / 2;
      w = Math.max(MIN_SPAN, focus[2] - focus[0]) + PAD;
      d = Math.max(MIN_SPAN, focus[3] - focus[1]) + PAD;
    } else {
      [cx, cz] = spec.plan.center;
      [w, d] = spec.plan.size;
    }
    target.current = { x: cx, z: cz, zoom: Math.min(size.width / w, size.height / d) };
    if (!placed.current) {
      // Primeira vez: sem animação.
      placed.current = true;
      camera.position.set(cx, 40, cz);
      camera.lookAt(cx, 0, cz);
      camera.zoom = target.current.zoom;
      camera.updateProjectionMatrix();
    }
    invalidate();
  }, [camera, focus, invalidate, size, spec.plan]);

  // Desliza até o ambiente escolhido. O quadro só é pedido enquanto a câmera anda.
  useFrame((_, delta) => {
    const goal = target.current;
    const k = 1 - Math.exp(-Math.min(delta, 0.1) * 7);
    const dx = goal.x - camera.position.x;
    const dz = goal.z - camera.position.z;
    const dzoom = goal.zoom - camera.zoom;
    const settled = Math.abs(dx) < 0.002 && Math.abs(dz) < 0.002 && Math.abs(dzoom) < goal.zoom * 0.001;
    if (settled) {
      camera.position.set(goal.x, 40, goal.z);
      camera.zoom = goal.zoom;
    } else {
      camera.position.set(camera.position.x + dx * k, 40, camera.position.z + dz * k);
      camera.zoom += dzoom * k;
    }
    camera.lookAt(camera.position.x, 0, camera.position.z);
    camera.updateProjectionMatrix();
    // Alguns quadros extras para sombras e ambiente assentarem.
    if (!settled) invalidate();
  });

  // Sombras e ambiente precisam de alguns quadros na abertura.
  useEffect(() => {
    let frames = 0;
    let id = 0;
    const tick = () => {
      invalidate();
      frames += 1;
      if (frames < 6) id = window.requestAnimationFrame(tick);
    };
    tick();
    return () => window.cancelAnimationFrame(id);
  }, [invalidate]);

  return null;
}

/** Contorno dourado do ambiente escolhido, acima do topo das paredes para não ficar escondido. */
function Outline({ area }: { area: PlanArea }) {
  const [x0, z0, x1, z1] = area;
  const material = useMemo(
    () => new THREE.MeshBasicMaterial({ color: "#d9b36a", toneMapped: false, transparent: true, opacity: 0.95 }),
    [],
  );
  const fill = useMemo(
    () => new THREE.MeshBasicMaterial({ color: "#d9b36a", toneMapped: false, transparent: true, opacity: 0.14, depthWrite: false }),
    [],
  );
  useEffect(
    () => () => {
      material.dispose();
      fill.dispose();
    },
    [material, fill],
  );
  const y = 3.2;
  const t = 0.11;
  const w = x1 - x0;
  const d = z1 - z0;
  const cx = (x0 + x1) / 2;
  const cz = (z0 + z1) / 2;
  return (
    <group>
      <mesh position={[cx, y - 0.01, cz]} rotation={[-Math.PI / 2, 0, 0]} material={fill}>
        <planeGeometry args={[w, d]} />
      </mesh>
      <mesh position={[cx, y, z0]} material={material}>
        <boxGeometry args={[w + t, 0.01, t]} />
      </mesh>
      <mesh position={[cx, y, z1]} material={material}>
        <boxGeometry args={[w + t, 0.01, t]} />
      </mesh>
      <mesh position={[x0, y, cz]} material={material}>
        <boxGeometry args={[t, 0.01, d + t]} />
      </mesh>
      <mesh position={[x1, y, cz]} material={material}>
        <boxGeometry args={[t, 0.01, d + t]} />
      </mesh>
    </group>
  );
}
