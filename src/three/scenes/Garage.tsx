import { useMemo } from "react";
import * as THREE from "three";
import { palette } from "../materials";
import { Armchair, At, Bx, Cyl, LedLine, Plant, ShadowSun, Soft, TableRound, Wall, type V3 } from "../kit";
import type { SceneSpec } from "./types";

// Garagem de alto padrão a partir da planta genérica.
// Interior: x 0–11; z 0–7,6. Parede de exposição em z = 0. Portão em z = 7,6.

const H = 3.0;
const W = 11;
const D = 7.6;

type Profile = [number, number][];

type CarShape = {
  w: number;
  l: number;
  /** Silhueta lateral: pares (comprimento, altura), frente em +comprimento. */
  body: Profile;
  /** Contorno da área de vidro (para-brisa, janelas e teto). */
  glass: Profile;
  paint: THREE.Material;
};

function profileGeometry(points: Profile, width: number, bevel: number, grow = 1) {
  const cx = points.reduce((sum, point) => sum + point[0], 0) / points.length;
  const cy = points.reduce((sum, point) => sum + point[1], 0) / points.length;
  const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(cx + (x - cx) * grow, cy + (y - cy) * grow)));
  const depth = Math.max(0.01, width - bevel * 2);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 4,
    curveSegments: 12,
  });
  geometry.rotateY(-Math.PI / 2);
  geometry.translate(depth / 2, 0, 0);
  geometry.computeVertexNormals();
  return geometry;
}

/** Carro estilizado a partir de um perfil lateral, frente em +z local. Sem marca nem placa. */
function Car({ p, shape }: { p: V3; shape: CarShape }) {
  const pal = palette();
  const { w, l, body, glass, paint } = shape;
  const wheelR = 0.36;
  const geometries = useMemo(
    () => ({ body: profileGeometry(body, w - 0.06, 0.12), glass: profileGeometry(glass, w - 0.03, 0.135) }),
    [body, glass, w],
  );
  const front = Math.max(...body.map((point) => point[0]));
  const rear = Math.min(...body.map((point) => point[0]));
  const lightY = body.reduce((best, point) => (point[0] > front - 0.3 ? Math.max(best, point[1]) : best), 0) - 0.12;
  return (
    <At p={p}>
      <mesh geometry={geometries.body} material={paint} castShadow receiveShadow />
      <mesh geometry={geometries.glass} material={pal.carGlass} />
      <Bx x={[-w / 2 + 0.25, w / 2 - 0.25]} y={[0.16, 0.42]} z={[-l / 2 + 0.4, l / 2 - 0.4]} m={pal.blackMatte} />
      {[-1, 1].map((side) =>
        [-1, 1].map((end) => (
          <group key={`${side}${end}`} position={[side * (w / 2 - 0.1), wheelR, end * (l / 2 - 0.85)]} rotation-z={Math.PI / 2}>
            <Cyl p={[0, 0, 0]} r={wheelR} h={0.26} m={pal.tyre} />
            <Cyl p={[0, -side * 0.131, 0]} r={wheelR * 0.64} h={0.012} m={pal.chrome} />
          </group>
        )),
      )}
      <LedLine x={[-w / 2 + 0.12, -w / 2 + 0.55]} y={[lightY - 0.03, lightY]} z={[front + 0.08, front + 0.1]} />
      <LedLine x={[w / 2 - 0.55, w / 2 - 0.12]} y={[lightY - 0.03, lightY]} z={[front + 0.08, front + 0.1]} />
      <Bx x={[-w / 2 + 0.3, w / 2 - 0.3]} y={[0.42, lightY - 0.12]} z={[front + 0.05, front + 0.09]} m={pal.blackMatte} cast={false} />
      <Bx x={[-w / 2 + 0.12, w / 2 - 0.12]} y={[lightY - 0.04, lightY]} z={[rear - 0.1, rear - 0.08]} m={pal.ledRed} cast={false} />
    </At>
  );
}

const COUPE: Omit<CarShape, "paint"> = {
  w: 1.95,
  l: 4.5,
  body: [[-2.25, 0.42], [-2.25, 0.8], [-1.95, 0.9], [-1.05, 1.24], [0.15, 1.26], [0.85, 0.94], [2.05, 0.82], [2.25, 0.62], [2.22, 0.42]],
  glass: [[-1.815, 0.951], [-1.05, 1.24], [0.15, 1.26], [0.78, 0.972]],
};

const SUV: Omit<CarShape, "paint"> = {
  w: 2.0,
  l: 4.8,
  body: [[-2.4, 0.46], [-2.4, 1.38], [-2.25, 1.8], [-1.9, 1.88], [0.7, 1.88], [1.25, 1.4], [2.3, 1.27], [2.4, 1.02], [2.38, 0.46]],
  glass: [[-2.357, 1.5], [-2.25, 1.8], [-1.9, 1.88], [0.7, 1.88], [1.2, 1.443]],
};

const SEDAN: Omit<CarShape, "paint"> = {
  w: 1.9,
  l: 4.8,
  body: [[-2.4, 0.42], [-2.4, 0.87], [-2.0, 0.97], [-1.2, 1.4], [0.3, 1.42], [1.05, 1.0], [2.25, 0.88], [2.4, 0.64], [2.36, 0.42]],
  glass: [[-1.88, 1.035], [-1.2, 1.4], [0.3, 1.42], [0.975, 1.042]],
};

function Niche({ x, y }: { x: number; y: number }) {
  const pal = palette();
  return (
    <group>
      <Bx x={[x, x + 0.9]} y={[y, y + 0.42]} z={[0.06, 0.3]} m={pal.blackMatte} />
      <Bx x={[x + 0.03, x + 0.87]} y={[y + 0.03, y + 0.39]} z={[0.08, 0.3]} m={pal.wallDark} />
      <LedLine x={[x + 0.05, x + 0.85]} y={[y + 0.37, y + 0.385]} z={[0.25, 0.28]} />
      <Soft p={[x + 0.45, y + 0.09, 0.2]} s={[0.36, 0.1, 0.16]} m={(Math.round(x * 10) + Math.round(y * 10)) % 2 ? pal.carPearl : pal.leather} radius={0.04} />
      <Bx x={[x, x + 0.9]} y={[y, y + 0.42]} z={[0.3, 0.31]} m={pal.glass} cast={false} />
    </group>
  );
}

function Garage() {
  const pal = palette();
  return (
    <group>
      <Backdrop />

      {/* Piso */}
      <Bx x={[0, W]} y={[-0.05, 0]} z={[0, D]} m={pal.garageFloor} cast={false} />
      <Bx x={[-4, W + 4]} y={[-0.25, -0.05]} z={[D, D + 4]} m={pal.asphalt} cast={false} />
      {[1.6, 4.2, 6.8, 9.4].map((x) => (
        <Bx key={x} x={[x - 0.03, x + 0.03]} y={[0, 0.004]} z={[0.8, 5.6]} m={pal.porcelain} cast={false} />
      ))}
      <Bx x={[1.6, 9.4]} y={[0, 0.004]} z={[5.57, 5.63]} m={pal.porcelain} cast={false} />

      <group name="ceiling">
        <Bx x={[-0.2, W + 0.2]} y={[H, H + 0.06]} z={[-0.2, D + 0.2]} m={pal.wallDark} cast={false} />
        {[1.2, 3.2, 5.2].map((z) => (
          <LedLine key={z} x={[1.5, 9.5]} y={[H - 0.02, H - 0.005]} z={[z, z + 0.05]} />
        ))}
      </group>

      {/* Paredes */}
      <Wall along="x" at={0} span={[-0.2, W + 0.2]} t={0.2} side={-1} h={H} m={pal.wallDark} />
      <Wall along="x" at={D} span={[-0.2, W + 0.2]} t={0.2} side={1} h={H} m={pal.wallDark} holes={[{ from: 2.0, to: 9.0, kind: "open", top: 2.6 }]} />
      <Wall along="z" at={0} span={[0, D]} t={0.2} side={-1} h={H} m={pal.paintWarm} />
      <Wall along="z" at={W} span={[0, D]} t={0.2} side={1} h={H} m={pal.paintWarm} />

      {/* Parede de exposição */}
      <Bx x={[0.8, 10.2]} y={[0, H]} z={[0, 0.06]} m={pal.slats} />
      <LedLine x={[0.8, 10.2]} y={[2.72, 2.74]} z={[0.06, 0.1]} />
      {[1.3, 2.4, 7.7, 8.8].map((x) => [1.15, 1.75].map((y) => <Niche key={`${x}-${y}`} x={x} y={y} />))}
      <Bx x={[3.9, 7.1]} y={[1.05, 2.45]} z={[0.06, 0.12]} m={pal.screen} />
      <LedLine x={[3.88, 7.12]} y={[2.45, 2.47]} z={[0.08, 0.12]} />
      <LedLine x={[3.88, 7.12]} y={[1.03, 1.05]} z={[0.08, 0.12]} />
      <Soft p={[5.5, 1.62, 0.14]} s={[2.1, 0.3, 0.04]} m={pal.carSilver} radius={0.015} />
      <Soft p={[5.35, 1.82, 0.14]} s={[1.0, 0.18, 0.035]} m={pal.carSilver} radius={0.015} />
      <Plant p={[10.55, 0, 0.45]} h={1.8} s={1.2} />

      {/* Bancada */}
      <Bx x={[0, 0.7]} y={[0.05, 0.88]} z={[1.4, 4.8]} m={pal.blackMatte} />
      <Bx x={[0, 0.74]} y={[0.88, 0.94]} z={[1.38, 4.82]} m={pal.oakLight} />
      <Bx x={[0, 0.03]} y={[1.05, 2.25]} z={[1.4, 4.8]} m={pal.cabinetDark} />
      <LedLine x={[0.05, 0.08]} y={[2.27, 2.29]} z={[1.45, 4.75]} />
      {[1.7, 2.0, 2.3, 2.6, 2.9, 3.3, 3.6, 3.9, 4.2, 4.5].map((z, index) => (
        <Bx key={z} x={[0.03, 0.06]} y={[1.3 + (index % 3) * 0.25, 1.55 + (index % 3) * 0.25 + (index % 2) * 0.12]} z={[z - 0.03, z + 0.03]} m={index % 4 === 0 ? pal.ledRed : pal.chrome} cast={false} />
      ))}
      <Bx x={[0.1, 0.5]} y={[0.94, 1.24]} z={[3.9, 4.5]} m={pal.cabinetDark} />

      {/* Armários */}
      <Bx x={[10.4, W]} y={[0, 2.5]} z={[1.0, 2.8]} m={pal.cabinetDark} />
      <Bx x={[10.4, W]} y={[0, 2.5]} z={[3.6, 5.2]} m={pal.cabinetDark} />
      <Bx x={[10.55, W]} y={[0, 2.5]} z={[2.8, 3.6]} m={pal.wallDark} />
      {[0.6, 1.2, 1.8].map((y) => (
        <group key={y}>
          <Bx x={[10.55, W]} y={[y, y + 0.03]} z={[2.8, 3.6]} m={pal.oakLight} />
          <LedLine x={[10.56, 10.6]} y={[y - 0.02, y]} z={[2.82, 3.58]} />
          <Bx x={[10.65, 10.95]} y={[y + 0.03, y + 0.25]} z={[2.95, 3.45]} m={pal.linenWarm} />
        </group>
      ))}
      <Cyl p={[10.0, 0.3, 4.9]} r={0.2} h={0.6} m={pal.gold} />

      {/* Utilidades e canto de apoio */}
      <Wall along="z" at={2.0} span={[6.0, D]} h={H} m={pal.wallDark} />
      <Wall along="x" at={6.0} span={[0, 2.0]} h={H} m={pal.wallDark} holes={[{ from: 1.0, to: 1.8, kind: "door" }]} />
      <Bx x={[0.1, 0.7]} y={[0, 0.85]} z={[6.4, 7.2]} m={pal.porcelain} />
      <Bx x={[1.3, 1.9]} y={[0, 0.9]} z={[6.9, 7.5]} m={pal.steel} />
      <Wall along="x" at={6.2} span={[9.0, W]} h={H} t={0.04} m={pal.blackMatte} holes={[{ from: 9.05, to: 10.95, kind: "window", bottom: 0.02, top: H - 0.05 }]} />
      <Wall along="z" at={9.0} span={[6.2, D]} h={H} t={0.04} m={pal.blackMatte} holes={[{ from: 6.25, to: 6.6, kind: "window", bottom: 0.02, top: H - 0.05 }, { from: 6.6, to: 7.5, kind: "open", top: 2.2 }]} />
      <Bx x={[9.0, W]} y={[0, 0.005]} z={[6.2, D]} m={pal.floorOak} cast={false} />
      <Armchair p={[10.0, 0, 7.0]} r={200} m={pal.leather} />
      <TableRound p={[9.5, 0, 6.7]} r={0.22} h={0.5} top={pal.marble} base={pal.brass} />
      <Bx x={[10.5, 10.98]} y={[0, 0.85]} z={[6.25, 6.75]} m={pal.blackMatte} />
      <Bx x={[10.48, 10.5]} y={[0.05, 0.8]} z={[6.28, 6.72]} m={pal.ledWarm} cast={false} />
      <Plant p={[10.7, 0.85, 6.5]} h={0.3} s={0.35} light />

      {/* Carros */}
      <Car p={[2.9, 0, 3.05]} shape={{ ...COUPE, paint: pal.carSilver }} />
      <Car p={[5.5, 0, 3.0]} shape={{ ...SUV, paint: pal.carBlack }} />
      <Car p={[8.1, 0, 3.05]} shape={{ ...SEDAN, paint: pal.carPearl }} />

      {/* Luz */}
      <hemisphereLight args={["#fff1dc", "#2b2620", 0.45]} />
      <ShadowSun pos={[4, 16, 7]} target={[5.5, 0, 3.8]} size={8} intensity={1.0} color="#fff1dc" />
      {[2.9, 5.5, 8.1].map((x) => (
        <pointLight key={x} position={[x, 2.7, 3.0]} intensity={12} distance={7} decay={2} color="#fff0dc" />
      ))}
      <pointLight position={[5.5, 2.3, 1.0]} intensity={8} distance={6} decay={2} color="#ffcf90" />
      <pointLight position={[10.0, 2.4, 6.9]} intensity={5} distance={4} decay={2} color="#ffcf90" />
      <pointLight position={[0.9, 2.2, 3.1]} intensity={4} distance={4} decay={2} color="#fff0dc" />
    </group>
  );
}

function Backdrop() {
  return (
    <mesh scale={300}>
      <sphereGeometry args={[1, 16, 8]} />
      <meshBasicMaterial color="#07080b" side={THREE.BackSide} />
    </mesh>
  );
}

export const garage: SceneSpec = {
  id: "garagem",
  title: "Garagem de três vagas",
  note: "Estudo 3D a partir de planta genérica. Sem medidas do projeto.",
  Component: Garage,
  overview: { pos: [14.5, 13.5, 15.5], look: [5.5, 0, 3.4] },
  plan: { center: [5.5, 4.2], size: [11.6, 9.2] },
  tour: [
    { t: 0, pos: [14.5, 13.5, 15.5], look: [5.5, 0, 3.4] },
    { t: 0.25, pos: [5.5, 1.7, 10.5], look: [5.5, 0.9, 2.5] },
    { t: 0.5, pos: [3.6, 1.6, 6.7], look: [0.4, 1.1, 3.0] },
    { t: 0.75, pos: [5.5, 1.6, 6.6], look: [5.5, 1.45, 0.2] },
    { t: 1, pos: [12.5, 9, 13], look: [5.5, 0, 3.4] },
  ],
  views: [
    { id: "geral", name: "Vista geral", pos: [14.5, 13.5, 15.5], look: [5.5, 0, 3.4] },
    { id: "entrada", name: "Entrada", pos: [5.5, 1.6, 9.2], look: [5.5, 0.9, 2.5] },
    { id: "exposicao", name: "Parede de exposição", pos: [5.5, 1.55, 6.6], look: [5.5, 1.45, 0] },
    { id: "bancada", name: "Bancada", pos: [2.3, 1.55, 6.0], look: [0.3, 1.1, 3.0] },
    { id: "carros", name: "Carros", pos: [6.9, 1.75, 7.3], look: [2.6, 0.6, 2.2] },
  ],
};
