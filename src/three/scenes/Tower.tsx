import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import bodoni from "@fontsource/bodoni-moda/files/bodoni-moda-latin-500-normal.woff?url";
import { palette } from "../materials";
import { Backdrop, Bx, ShadowSun, type V3 } from "../kit";
import type { SceneSpec } from "./types";

// Torre a partir da fachada de estudo: 22 andares sobre um pódio de arcos.
// O número de andares foi contado na imagem de estudo, não vem de projeto.

const FLOORS = 22;
const FLOOR_H = 3.3;
const BASE = 12;
const TOP = BASE + FLOORS * FLOOR_H;
const CORE: [number, number] = [11, 8];
const SLAB: [number, number] = [12.6, 9.6];
const TOWER_Z = -1;

function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function LitWindows() {
  const pal = palette();
  const mesh = useMemo(() => {
    const random = seeded(9);
    const bay = 2.75;
    const transforms: { p: THREE.Vector3; r: number; w: number }[] = [];
    for (let floor = 0; floor < FLOORS; floor += 1) {
      const y = BASE + floor * FLOOR_H + 0.32 + 1.35;
      const faces: [number, number, number, number][] = [
        [0, CORE[1] + 0.03, 0, Math.round((CORE[0] * 2) / bay)],
        [0, -CORE[1] - 0.03, Math.PI, Math.round((CORE[0] * 2) / bay)],
        [CORE[0] + 0.03, 0, Math.PI / 2, Math.round((CORE[1] * 2) / bay)],
        [-CORE[0] - 0.03, 0, -Math.PI / 2, Math.round((CORE[1] * 2) / bay)],
      ];
      faces.forEach(([fx, fz, rot, count], face) => {
        const half = face < 2 ? CORE[0] : CORE[1];
        for (let index = 0; index < count; index += 1) {
          if (random() > 0.4) continue;
          const along = -half + ((half * 2) / count) * (index + 0.5);
          const p = face < 2 ? new THREE.Vector3(along, y, fz + TOWER_Z) : new THREE.Vector3(fx, y, along + TOWER_Z);
          transforms.push({ p, r: rot, w: (half * 2) / count - 0.3 });
        }
      });
    }
    const geometry = new THREE.PlaneGeometry(1, 2.5);
    const instanced = new THREE.InstancedMesh(geometry, pal.windowLit, transforms.length);
    const matrix = new THREE.Matrix4();
    const color = new THREE.Color();
    const random2 = seeded(31);
    transforms.forEach((item, index) => {
      matrix.compose(item.p, new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), item.r), new THREE.Vector3(item.w, 1, 1));
      instanced.setMatrixAt(index, matrix);
      const level = 0.2 + random2() * 0.6;
      color.setHSL(0.085 + random2() * 0.03, 0.75, 0.5).multiplyScalar(level);
      instanced.setColorAt(index, color);
    });
    instanced.instanceMatrix.needsUpdate = true;
    if (instanced.instanceColor) instanced.instanceColor.needsUpdate = true;
    return instanced;
  }, [pal.windowLit]);
  return <primitive object={mesh} />;
}

function Floors() {
  const pal = palette();
  const ledLevels = new Set([7, 14, FLOORS - 1]);
  return (
    <group>
      <Bx x={[-CORE[0], CORE[0]]} y={[BASE, TOP]} z={[-CORE[1] + TOWER_Z, CORE[1] + TOWER_Z]} m={pal.glassTower} />
      {Array.from({ length: FLOORS }, (_, floor) => {
        const y = BASE + floor * FLOOR_H;
        const sx = SLAB[0] - (floor % 2) * 0.25;
        const sz = SLAB[1] - (floor % 2) * 0.25;
        const z0 = -sz + TOWER_Z;
        const z1 = sz + TOWER_Z;
        return (
          <group key={floor}>
            <Bx x={[-sx, sx]} y={[y, y + 0.32]} z={[z0, z1]} m={pal.stone} />
            <Bx x={[-sx, sx]} y={[y + 0.32, y + 1.35]} z={[z1 - 0.04, z1]} m={pal.railing} cast={false} />
            <Bx x={[-sx, sx]} y={[y + 0.32, y + 1.35]} z={[z0, z0 + 0.04]} m={pal.railing} cast={false} />
            <Bx x={[sx - 0.04, sx]} y={[y + 0.32, y + 1.35]} z={[z0, z1]} m={pal.railing} cast={false} />
            <Bx x={[-sx, -sx + 0.04]} y={[y + 0.32, y + 1.35]} z={[z0, z1]} m={pal.railing} cast={false} />
            {ledLevels.has(floor) ? (
              <group>
                <Bx x={[-sx, sx]} y={[y - 0.02, y + 0.03]} z={[z1, z1 + 0.04]} m={pal.ledGold} cast={false} />
                <Bx x={[sx, sx + 0.04]} y={[y - 0.02, y + 0.03]} z={[z0, z1]} m={pal.ledGold} cast={false} />
                <Bx x={[-sx - 0.04, -sx]} y={[y - 0.02, y + 0.03]} z={[z0, z1]} m={pal.ledGold} cast={false} />
              </group>
            ) : null}
          </group>
        );
      })}
      {/* Coroamento recuado */}
      <Bx x={[-9, 9]} y={[TOP, TOP + 4.2]} z={[-6 + TOWER_Z, 6 + TOWER_Z]} m={pal.glassTower} />
      <Bx x={[-12.6, 12.6]} y={[TOP, TOP + 0.35]} z={[-9.6 + TOWER_Z, 9.6 + TOWER_Z]} m={pal.stone} />
      <Bx x={[-9.6, 9.6]} y={[TOP + 4.2, TOP + 4.7]} z={[-6.6 + TOWER_Z, 6.6 + TOWER_Z]} m={pal.stone} />
      <Bx x={[-9.6, 9.6]} y={[TOP + 4.7, TOP + 4.76]} z={[6.6 + TOWER_Z, 6.66 + TOWER_Z]} m={pal.ledGold} cast={false} />
      <Bx x={[9.6, 9.66]} y={[TOP + 4.7, TOP + 4.76]} z={[-6.6 + TOWER_Z, 6.66 + TOWER_Z]} m={pal.ledGold} cast={false} />
      <Bx x={[-9.66, -9.6]} y={[TOP + 4.7, TOP + 4.76]} z={[-6.6 + TOWER_Z, 6.66 + TOWER_Z]} m={pal.ledGold} cast={false} />
      <Bx x={[-12.6, 12.6]} y={[TOP + 0.35, TOP + 0.39]} z={[9.6 + TOWER_Z, 9.64 + TOWER_Z]} m={pal.ledGold} cast={false} />
    </group>
  );
}

const ARCHES = [-12, 0, 12];
const ARCH_HALF = 4;
const ARCH_SPRING = 5.5;
const FRONT = 13.2;
const DEPTH = 4.2;

function Podium() {
  const pal = palette();
  const facade = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-18, 0);
    shape.lineTo(18, 0);
    shape.lineTo(18, BASE);
    shape.lineTo(-18, BASE);
    shape.lineTo(-18, 0);
    ARCHES.forEach((cx) => {
      const hole = new THREE.Path();
      hole.moveTo(cx - ARCH_HALF, 0);
      hole.lineTo(cx - ARCH_HALF, ARCH_SPRING);
      hole.absarc(cx, ARCH_SPRING, ARCH_HALF, Math.PI, 0, true);
      hole.lineTo(cx + ARCH_HALF, 0);
      hole.lineTo(cx - ARCH_HALF, 0);
      shape.holes.push(hole);
    });
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: false, curveSegments: 48 });
    geometry.translate(0, 0, FRONT - DEPTH);
    return geometry;
  }, []);

  const outlines = useMemo(
    () =>
      ARCHES.map((cx) => {
        const r = ARCH_HALF + 0.35;
        const path = new THREE.CurvePath<THREE.Vector3>();
        path.add(new THREE.LineCurve3(new THREE.Vector3(cx - r, 0.2, FRONT + 0.05), new THREE.Vector3(cx - r, ARCH_SPRING, FRONT + 0.05)));
        const arc = new THREE.EllipseCurve(cx, ARCH_SPRING, r, r, Math.PI, 0, true, 0);
        const points = arc.getPoints(48).map((point) => new THREE.Vector3(point.x, point.y, FRONT + 0.05));
        path.add(new THREE.CatmullRomCurve3(points));
        path.add(new THREE.LineCurve3(new THREE.Vector3(cx + r, ARCH_SPRING, FRONT + 0.05), new THREE.Vector3(cx + r, 0.2, FRONT + 0.05)));
        return new THREE.TubeGeometry(path, 200, 0.05, 6, false);
      }),
    [],
  );

  const glassZ = FRONT - DEPTH + 0.4;
  return (
    <group>
      <mesh geometry={facade} material={pal.travertine} castShadow receiveShadow />
      <Bx x={[-18, 18]} y={[0, BASE]} z={[-12, FRONT - DEPTH]} m={pal.stone} />
      <Bx x={[-18.3, 18.3]} y={[BASE, BASE + 0.5]} z={[-12.3, FRONT + 0.2]} m={pal.stone} />
      {outlines.map((geometry, index) => (
        <mesh key={index} geometry={geometry} material={pal.ledGold} />
      ))}
      {ARCHES.map((cx) => (
        <group key={cx}>
          <mesh position={[cx, 4.5, FRONT - DEPTH + 0.02]} material={pal.lobbyGlow}>
            <planeGeometry args={[ARCH_HALF * 2, 9]} />
          </mesh>
          <Bx x={[cx - ARCH_HALF, cx + ARCH_HALF]} y={[0, ARCH_SPRING + ARCH_HALF]} z={[glassZ - 0.01, glassZ + 0.01]} m={pal.glass} cast={false} />
          {[-2, 0, 2].map((dx) => (
            <Bx key={dx} x={[cx + dx - 0.04, cx + dx + 0.04]} y={[0, ARCH_SPRING + Math.sqrt(Math.max(0, ARCH_HALF * ARCH_HALF - dx * dx))]} z={[glassZ - 0.04, glassZ + 0.04]} m={pal.blackMatte} />
          ))}
          {[2.6, 5.2, 7.6].map((y) => (
            <Bx key={y} x={[cx - ARCH_HALF, cx + ARCH_HALF]} y={[y - 0.04, y + 0.04]} z={[glassZ - 0.04, glassZ + 0.04]} m={pal.blackMatte} />
          ))}
          <mesh position={[cx, 7.4, FRONT - DEPTH + 1.6]} rotation-x={Math.PI / 2} material={pal.ledWarm}>
            <torusGeometry args={[1.1, 0.04, 8, 48]} />
          </mesh>
        </group>
      ))}
      <Text
        font={bodoni}
        fontSize={1.15}
        letterSpacing={0.06}
        position={[0, 10.55, FRONT + 0.06]}
        anchorX="center"
        anchorY="middle"
        color="#f4cf86"
      >
        PALAIS TOWER
      </Text>
      <Bx x={[-10.8, -6.2]} y={[10.52, 10.58]} z={[FRONT, FRONT + 0.06]} m={pal.ledGold} cast={false} />
      <Bx x={[6.2, 10.8]} y={[10.52, 10.58]} z={[FRONT, FRONT + 0.06]} m={pal.ledGold} cast={false} />
    </group>
  );
}

function Palm({ p, h = 8, lean = 0.06 }: { p: V3; h?: number; lean?: number }) {
  const pal = palette();
  const { trunk, frond, crown } = useMemo(() => {
    const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(h * lean, h * 0.55, 0), new THREE.Vector3(h * lean * 2.2, h, 0));
    const trunkGeometry = new THREE.TubeGeometry(curve, 24, 0.22, 10, false);
    const leaf = new THREE.PlaneGeometry(0.9, 3.4, 4, 14);
    const position = leaf.attributes.position as THREE.BufferAttribute;
    for (let index = 0; index < position.count; index += 1) {
      const along = (position.getY(index) + 1.7) / 3.4;
      const across = position.getX(index) / 0.45;
      position.setX(index, position.getX(index) * (1 - along * 0.85));
      position.setZ(index, -along * along * 1.6 + Math.abs(across) * 0.12);
      position.setY(index, along * 3.4);
    }
    leaf.computeVertexNormals();
    return { trunk: trunkGeometry, frond: leaf, crown: curve.getPoint(1) };
  }, [h, lean]);
  return (
    <group position={p}>
      <mesh geometry={trunk} material={pal.trunk} castShadow />
      {Array.from({ length: 11 }, (_, index) => (
        <group key={index} position={crown} rotation={[0, (index / 11) * Math.PI * 2, 0]}>
          <mesh geometry={frond} material={pal.frond} rotation-x={-0.95 - (index % 3) * 0.18} castShadow />
        </group>
      ))}
      <mesh position={[0, 0.05, 0]} rotation-x={-Math.PI / 2} material={pal.ledWarm}>
        <circleGeometry args={[0.35, 20]} />
      </mesh>
    </group>
  );
}

function City() {
  const pal = palette();
  const blocks = useMemo(() => {
    const random = seeded(77);
    const list: { x: number; z: number; w: number; d: number; h: number; tex: number }[] = [];
    while (list.length < 140) {
      const angle = random() * Math.PI * 2;
      const radius = 150 + random() * 420;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      if (z < -70 && x < 120) continue;
      list.push({ x, z, w: 10 + random() * 18, d: 10 + random() * 18, h: 8 + Math.pow(random(), 2.4) * 55, tex: Math.floor(random() * 3) });
    }
    return list;
  }, []);
  const materials = useMemo(
    () =>
      pal.city.map(
        (texture) =>
          new THREE.MeshStandardMaterial({ color: "#14171d", roughness: 0.6, emissive: "#ffffff", emissiveMap: texture, emissiveIntensity: 0.9 }),
      ),
    [pal.city],
  );
  return (
    <group>
      {blocks.map((block, index) => (
        <mesh key={index} position={[block.x, block.h / 2, block.z]} material={materials[block.tex]}>
          <boxGeometry args={[block.w, block.h, block.d]} />
        </mesh>
      ))}
    </group>
  );
}

function Fog() {
  const scene = useThree((state) => state.scene);
  useEffect(() => {
    const previous = scene.fog;
    scene.fog = new THREE.Fog("#3d4a72", 160, 950);
    return () => {
      scene.fog = previous;
    };
  }, [scene]);
  return null;
}

function Tower() {
  const pal = palette();
  return (
    <group>
      <Fog />
      <Backdrop ground={0.02} />
      <City />

      {/* Chão, rua e lago */}
      <Bx x={[-60, 60]} y={[-0.1, 0]} z={[-40, 26]} m={pal.plaza} cast={false} />
      <Bx x={[-400, 400]} y={[-0.12, -0.02]} z={[26, 40]} m={pal.asphalt} cast={false} />
      {Array.from({ length: 24 }, (_, index) => (
        <Bx key={index} x={[-120 + index * 10, -116 + index * 10]} y={[-0.02, -0.01]} z={[32.9, 33.1]} m={pal.porcelain} cast={false} />
      ))}
      <mesh position={[-200, 0.01, -520]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[1600, 900]} />
        <meshStandardMaterial color="#0b1424" roughness={0.08} metalness={0.7} />
      </mesh>

      <Podium />
      <Floors />
      <LitWindows />

      {[-24, -20, 20, 24].map((x, index) => (
        <Palm key={x} p={[x, 0, 17 + (index % 2) * 3]} h={8 + (index % 2) * 1.5} lean={index < 2 ? -0.05 : 0.05} />
      ))}
      <Palm p={[-30, 0, 4]} h={9} lean={0.04} />
      <Palm p={[30, 0, 4]} h={8.5} lean={-0.04} />

      {/* Luz de fim de tarde */}
      <hemisphereLight args={["#7d90c9", "#2a1d14", 0.55]} />
      <ShadowSun pos={[-90, 70, -40]} target={[0, 30, 0]} size={55} intensity={1.3} color="#ffb27a" map={2048} />
      <directionalLight position={[60, 40, 90]} intensity={0.35} color="#9fb3e6" />
      {ARCHES.map((cx) => (
        <pointLight key={cx} position={[cx, 1.2, FRONT + 2.5]} intensity={90} distance={18} decay={2} color="#ffcf90" />
      ))}
    </group>
  );
}

export const tower: SceneSpec = {
  id: "torre",
  title: "Palais Tower",
  note: "Estudo 3D a partir da fachada de estudo. 22 andares contados na imagem, sem projeto.",
  Component: Tower,
  exterior: true,
  overview: { pos: [78, 46, 112], look: [0, 40, 0] },
  views: [
    { id: "geral", name: "Vista geral", pos: [78, 46, 112], look: [0, 40, 0] },
    { id: "rua", name: "Da rua", pos: [16, 1.7, 38], look: [0, 34, 0] },
    { id: "arcos", name: "Arcos", pos: [0, 6, 42], look: [0, 6.5, 12] },
    { id: "coroamento", name: "Coroamento", pos: [40, 98, 54], look: [0, 84, 0] },
    { id: "lago", name: "Do lago", pos: [-80, 28, -70], look: [0, 42, 0] },
  ],
};
