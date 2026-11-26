import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useThree } from "@react-three/fiber";
import { CameraControls, CameraControlsImpl } from "@react-three/drei";
import { CeilingToggle, Effects, Lighting } from "./stage";
import { scenes } from "./scenes";
import type { SceneId, SceneSpec, View } from "./scenes/types";

const { ACTION } = CameraControlsImpl;

type ExplorerProps = {
  scene: SceneId;
  onClose?: () => void;
  /** Modo de captura: sem interface, numa vista fixa. Usado para gerar imagens de partida do Grok. */
  still?: string;
};

export default function Explorer({ scene, onClose, still }: ExplorerProps) {
  const spec = scenes[scene];
  const firstView = spec.views.find((item) => item.id === still) ?? spec.views[0];
  const [view, setView] = useState<View>(firstView);
  const [ready, setReady] = useState(false);
  const [veil, setVeil] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (still) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, still]);

  return (
    <div
      className={still ? "explorer explorer-still" : "explorer"}
      role={still ? undefined : "dialog"}
      aria-modal={still ? undefined : true}
      aria-label={`${spec.title} em 3D`}
    >
      <Canvas
        shadows
        dpr={still ? 2 : [1, 1.75]}
        camera={{ fov: 50, near: 0.05, far: 3000, position: firstView.pos }}
        gl={{ antialias: false, preserveDrawingBuffer: Boolean(still), powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#0d0f14"]} />
        <Suspense fallback={null}>
          <SceneContent spec={spec} view={view} onReady={() => setReady(true)} onVeil={setVeil} still={Boolean(still)} />
        </Suspense>
      </Canvas>

      <div className="explorer-veil" data-on={!ready || veil ? "true" : "false"} aria-hidden="true">
        {!ready ? <span>Montando a cena…</span> : null}
      </div>

      {still ? null : (
        <>
          <header className="explorer-top">
            <div>
              <h2>{spec.title}</h2>
              <p>{spec.note}</p>
            </div>
            <button type="button" className="explorer-close" ref={closeRef} onClick={onClose}>
              Fechar
            </button>
          </header>
          <footer className="explorer-bottom">
            <nav aria-label="Pontos de vista">
              {spec.views.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === view.id}
                  onClick={() => setView(item)}
                >
                  {item.name}
                </button>
              ))}
            </nav>
            <p className="explorer-hint">
              {isEye(spec, view)
                ? "Arraste para olhar em volta. Role ou use dois dedos para aproximar."
                : "Arraste para girar. Role ou use dois dedos para aproximar."}
            </p>
          </footer>
        </>
      )}
    </div>
  );
}

function isEye(spec: SceneSpec, view: View) {
  return !spec.exterior && view.pos[1] < 3;
}

function SceneContent({
  spec,
  view,
  onReady,
  onVeil,
  still,
}: {
  spec: SceneSpec;
  view: View;
  onReady: () => void;
  onVeil: (on: boolean) => void;
  still: boolean;
}) {
  const Scene = spec.Component;
  const gl = useThree((state) => state.gl);

  useEffect(() => {
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
    // Dá um quadro para os shaders compilarem antes de tirar o véu.
    const id = window.setTimeout(onReady, 350);
    return () => window.clearTimeout(id);
  }, [gl, onReady]);

  return (
    <>
      <Lighting exterior={Boolean(spec.exterior)} />
      <Scene />
      <Rig spec={spec} view={view} onVeil={onVeil} still={still} />
      <CeilingToggle enabled={!spec.exterior} />
      <Effects exterior={Boolean(spec.exterior)} />
    </>
  );
}

function Rig({ spec, view, onVeil, still }: { spec: SceneSpec; view: View; onVeil: (on: boolean) => void; still: boolean }) {
  const controls = useRef<CameraControlsImpl>(null);
  const camera = useThree((state) => state.camera) as THREE.PerspectiveCamera;
  const size = useThree((state) => state.size);
  const previous = useRef<View | null>(null);

  const configure = useCallback(
    (target: View) => {
      const control = controls.current;
      if (!control) return;
      const eye = isEye(spec, target);
      control.smoothTime = 0.55;
      control.draggingSmoothTime = 0.12;
      if (eye) {
        control.minDistance = 0.01;
        control.maxDistance = 0.2;
        control.minPolarAngle = 0.45;
        control.maxPolarAngle = 2.35;
        control.azimuthRotateSpeed = -0.35;
        control.polarRotateSpeed = -0.35;
        control.mouseButtons.left = ACTION.ROTATE;
        control.mouseButtons.right = ACTION.NONE;
        control.mouseButtons.wheel = ACTION.ZOOM;
        control.touches.one = ACTION.TOUCH_ROTATE;
        control.touches.two = ACTION.TOUCH_ZOOM;
        control.touches.three = ACTION.NONE;
        control.minZoom = 1;
        control.maxZoom = 2.2;
      } else {
        const exterior = Boolean(spec.exterior);
        control.minDistance = exterior ? 25 : 4;
        control.maxDistance = exterior ? 320 : 40;
        control.minPolarAngle = 0.15;
        control.maxPolarAngle = exterior ? 1.5 : 1.25;
        control.azimuthRotateSpeed = 1;
        control.polarRotateSpeed = 1;
        control.mouseButtons.left = ACTION.ROTATE;
        control.mouseButtons.right = ACTION.TRUCK;
        control.mouseButtons.wheel = ACTION.DOLLY;
        control.touches.one = ACTION.TOUCH_ROTATE;
        control.touches.two = ACTION.TOUCH_DOLLY_TRUCK;
        control.touches.three = ACTION.NONE;
      }
    },
    [spec],
  );

  // Lente: interiores pedem campo horizontal largo, mesmo no celular em pé.
  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const eye = isEye(spec, view);
    const minHorizontal = eye ? 78 : spec.exterior ? 40 : 46;
    const baseVertical = eye ? 52 : spec.exterior ? 36 : 34;
    const fromHorizontal = (2 * Math.atan(Math.tan((minHorizontal * Math.PI) / 360) / aspect) * 180) / Math.PI;
    camera.fov = Math.min(100, Math.max(baseVertical, fromHorizontal));
    camera.updateProjectionMatrix();
  }, [camera, size, spec, view]);

  useEffect(() => {
    const control = controls.current;
    if (!control) return;
    const from = previous.current;
    previous.current = view;
    configure(view);
    const eye = isEye(spec, view);
    const [px, py, pz] = view.pos;
    let [tx, ty, tz] = view.look;
    if (eye) {
      // Primeira pessoa: o alvo fica a poucos centímetros à frente, então girar é olhar em volta.
      const direction = new THREE.Vector3(tx - px, ty - py, tz - pz).normalize().multiplyScalar(0.08);
      tx = px + direction.x;
      ty = py + direction.y;
      tz = pz + direction.z;
    }
    void control.zoomTo(1, !still);
    if (!from || still) {
      void control.setLookAt(px, py, pz, tx, ty, tz, false);
      return;
    }
    if (eye && isEye(spec, from)) {
      // De um cômodo a outro: escurece, troca e clareia, para a câmera não atravessar paredes.
      onVeil(true);
      const id = window.setTimeout(() => {
        void control.setLookAt(px, py, pz, tx, ty, tz, false);
        window.setTimeout(() => onVeil(false), 120);
      }, 260);
      return () => window.clearTimeout(id);
    }
    void control.setLookAt(px, py, pz, tx, ty, tz, true);
    return undefined;
  }, [configure, onVeil, spec, still, view]);

  return <CameraControls ref={controls} makeDefault />;
}
