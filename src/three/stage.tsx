import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Bloom, EffectComposer, N8AO, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";

// Peças comuns ao explorador, ao tour do scroll e à planta.

export function facing(from: [number, number, number], to: [number, number, number]): [number, number, number] {
  const helper = new THREE.Object3D();
  helper.position.set(...from);
  helper.lookAt(...to);
  return [helper.rotation.x, helper.rotation.y, helper.rotation.z];
}

/** Reflexos e luz ambiente sem baixar HDR: painéis de luz gerados na hora. */
export function Lighting({ exterior }: { exterior: boolean }) {
  return (
    <Environment resolution={256} frames={1} environmentIntensity={exterior ? 0.7 : 0.45}>
      {exterior ? (
        <>
          <Lightformer form="rect" intensity={1.2} color="#7f95d6" position={[0, 40, 0]} rotation-x={Math.PI / 2} scale={[120, 120, 1]} />
          <Lightformer form="rect" intensity={2.4} color="#ffb07a" position={[-60, 6, -40]} rotation={facing([-60, 6, -40], [0, 0, 0])} scale={[120, 12, 1]} />
          <Lightformer form="rect" intensity={0.8} color="#c6d2f2" position={[60, 10, 60]} rotation={facing([60, 10, 60], [0, 0, 0])} scale={[80, 20, 1]} />
        </>
      ) : (
        <>
          <Lightformer form="rect" intensity={1.6} color="#ffe2bd" position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
          <Lightformer form="rect" intensity={1.2} color="#9fb4e0" position={[0, 2, -12]} rotation={facing([0, 2, -12], [0, 1, 0])} scale={[16, 3, 1]} />
          <Lightformer form="rect" intensity={0.9} color="#ffd2a0" position={[10, 2, 4]} rotation={facing([10, 2, 4], [0, 1, 0])} scale={[8, 3, 1]} />
          <Lightformer form="ring" intensity={1.5} color="#ffcf8a" position={[-6, 3, 6]} rotation={facing([-6, 3, 6], [0, 1, 0])} scale={2} />
        </>
      )}
    </Environment>
  );
}

export function CeilingToggle({ enabled }: { enabled: boolean }) {
  const scene = useThree((state) => state.scene);
  const ceilings = useRef<THREE.Object3D[]>([]);
  useEffect(() => {
    const found: THREE.Object3D[] = [];
    scene.traverse((object) => {
      if (object.name === "ceiling" || (object instanceof THREE.Mesh && object.material.name?.startsWith("Forro da garagem"))) found.push(object);
    });
    ceilings.current = found;
  }, [scene]);
  useFrame(({ camera }) => {
    if (!enabled) return;
    const inside = camera.position.y < 2.75;
    ceilings.current.forEach((object) => {
      object.visible = inside;
    });
  });
  return null;
}


/** Pós-processamento: sombra de contato nos interiores, brilho nos LEDs e tone mapping. */
export function Effects({ exterior, light = false }: { exterior: boolean; light?: boolean }) {
  return (
    <EffectComposer multisampling={light ? 0 : 4}>
      {exterior ? <></> : <N8AO halfRes aoRadius={0.55} intensity={2.2} distanceFalloff={0.8} quality={light ? "low" : "medium"} />}
      <Bloom mipmapBlur luminanceThreshold={0.95} intensity={exterior ? 0.9 : 0.55} radius={0.7} />
      <Vignette offset={0.32} darkness={0.55} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  );
}

/** Campo de visão vertical que garante um campo horizontal mínimo, inclusive no celular em pé. */
export function fitFov(aspect: number, minHorizontal: number, baseVertical: number) {
  const fromHorizontal = (2 * Math.atan(Math.tan((minHorizontal * Math.PI) / 360) / aspect) * 180) / Math.PI;
  return Math.min(100, Math.max(baseVertical, fromHorizontal));
}

/** Sombras suaves. */
export function SoftShadows() {
  const gl = useThree((state) => state.gl);
  useEffect(() => {
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
  }, [gl]);
  return null;
}
