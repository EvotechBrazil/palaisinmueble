import { Mobiliario } from "../Mobiliario";
import { palette } from "../materials";
import {
  Backdrop,
  Bx,
  Chair,
  Downlight,
  KitchenRun,
  LedLine,
  Monitor,
  Pendant,
  Plant,
  Rug,
  ShadowSun,
  TableOval,
  TableRect,
  TableRound,
  TaskChair,
  Toilet,
  Vanity,
  Wall,
} from "../kit";
import type { SceneSpec } from "./types";

// Escritório de alto padrão a partir da planta genérica.
// Interior: x 0–9,6; z 0–7,2. Janelas em z = 0 e x = 9,6. Entrada em z = 7,2.

const H = 2.9;
const W = 9.6;
const D = 7.2;

function BenchDesk({ x, z }: { x: number; z: number }) {
  const pal = palette();
  const seats = [-0.6, 0.6];
  return (
    <group>
      <TableRect p={[x, 0, z]} w={1.5} d={2.4} top={pal.oakLight} legs={pal.blackMatte} />
      <Bx x={[x - 0.1, x + 0.1]} y={[0.75, 0.98]} z={[z - 1.1, z + 1.1]} m={pal.oak} />
      <Plant p={[x, 0.98, z - 0.55]} h={0.25} s={0.3} light />
      <Plant p={[x, 0.98, z + 0.55]} h={0.25} s={0.3} light />
      {seats.map((dz) => (
        <group key={dz}>
          <Monitor p={[x - 0.3, 0.75, z + dz]} r={-90} />
          <Monitor p={[x + 0.3, 0.75, z + dz]} r={90} />
          <TaskChair p={[x - 1.0, 0, z + dz]} r={90} m={pal.linenWarm} />
          <TaskChair p={[x + 1.0, 0, z + dz]} r={-90} m={pal.linenWarm} />
        </group>
      ))}
    </group>
  );
}

function Office() {
  const pal = palette();
  return (
    <group>
      <Backdrop ground={-48} center={[4.8, 0, 3.6]} />

      {/* Pisos */}
      <Bx x={[0, W]} y={[-0.05, 0]} z={[0, D]} m={pal.travertine} cast={false} />
      <Bx x={[0, 2.4]} y={[0, 0.005]} z={[2.8, 4.8]} m={pal.bathTiles} cast={false} />
      <Rug x={[6.75, 9.25]} z={[0.4, 3.0]} m={pal.rugGrey} />
      <Rug x={[6.9, 9.2]} z={[4.2, 6.6]} />
      <Rug x={[2.8, 5.3]} z={[5.6, 7.0]} />

      <group name="ceiling">
        <Bx x={[-0.2, W + 0.2]} y={[H, H + 0.06]} z={[-0.2, D + 0.2]} m={pal.ceiling} cast={false} />
        <LedLine x={[6.6, 9.4]} y={[H - 0.02, H - 0.005]} z={[0.2, 0.24]} />
        <LedLine x={[9.36, 9.4]} y={[H - 0.02, H - 0.005]} z={[0.2, 3.2]} />
        {[
          [3.6, 1.0],
          [5.3, 1.0],
          [3.6, 2.6],
          [5.3, 2.6],
          [3.4, 5.2],
          [5.4, 5.2],
          [4.4, 6.5],
          [8.0, 4.6],
          [8.0, 6.4],
          [1.2, 1.4],
          [1.2, 3.8],
        ].map(([x, z]) => (
          <Downlight key={`${x}-${z}`} x={x} z={z} y={H - 0.002} />
        ))}
      </group>

      {/* Paredes externas */}
      <Wall
        along="x"
        at={0}
        span={[-0.2, W + 0.2]}
        t={0.2}
        side={-1}
        h={H}
        holes={[
          { from: 0.4, to: 2.0, kind: "window", bottom: 0.6, top: 2.6 },
          { from: 2.8, to: 6.0, kind: "window", bottom: 0.6, top: 2.6 },
          { from: 6.8, to: 9.2, kind: "window", bottom: 0.6, top: 2.6 },
        ]}
      />
      <Wall
        along="x"
        at={D}
        span={[-0.2, W + 0.2]}
        t={0.2}
        side={1}
        h={H}
        holes={[
          { from: 5.5, to: 6.3, kind: "door", leaf: 1 },
          { from: 7.0, to: 9.0, kind: "window", bottom: 0.6, top: 2.6 },
        ]}
      />
      <Wall along="z" at={0} span={[0, D]} t={0.2} side={-1} h={H} />
      <Wall along="z" at={W} span={[0, D]} t={0.2} side={1} h={H} holes={[{ from: 4.0, to: 6.6, kind: "window", bottom: 0.6, top: 2.6 }]} />

      {/* Copa, banheiro e depósito */}
      <Wall along="z" at={2.4} span={[0, 2.8]} h={H} holes={[{ from: 1.7, to: 2.6, kind: "open", top: 2.3 }]} />
      <Wall along="x" at={2.8} span={[0, 2.4]} h={H} />
      <Wall along="z" at={2.4} span={[2.8, 4.8]} h={H} holes={[{ from: 3.4, to: 4.2, kind: "door" }]} />
      <Bx x={[2.4, 2.44]} y={[0, 2.1]} z={[3.45, 4.15]} m={pal.walnut} />
      <Wall along="x" at={4.8} span={[0, 2.4]} h={H} />
      <Wall along="z" at={2.4} span={[4.8, D]} h={H} holes={[{ from: 5.4, to: 6.2, kind: "door" }]} />
      <Bx x={[2.4, 2.44]} y={[0, 2.1]} z={[5.45, 6.15]} m={pal.walnut} />
      <KitchenRun p={[0, 0, 2.6]} r={90} w={2.4} sink={1.6} />
      <TableRound p={[1.55, 0, 1.25]} r={0.45} h={0.75} top={pal.oakLight} base={pal.blackMatte} />
      <Chair p={[1.55, 0, 0.55]} r={0} />
      <Chair p={[2.1, 0, 1.6]} r={-120} />
      <Chair p={[1.0, 0, 1.75]} r={120} />
      <Plant p={[2.05, 0, 0.35]} h={1.2} s={0.8} />
      <Vanity p={[0, 0, 3.4]} r={90} w={0.9} />
      <Toilet p={[1.0, 0, 4.5]} r={180} />
      {[5.2, 6.0, 6.8].map((z) => (
        <Bx key={z} x={[0.05, 0.6]} y={[0, 2.2]} z={[z - 0.38, z + 0.38]} m={pal.oakLight} />
      ))}

      {/* Área de trabalho */}
      <BenchDesk x={3.6} z={1.75} />
      <BenchDesk x={5.35} z={1.75} />

      {/* Recepção */}
      <Bx x={[3.0, 5.8]} y={[0, 2.5]} z={[3.85, 3.97]} m={pal.slats} />
      <LedLine x={[3.0, 5.8]} y={[2.5, 2.52]} z={[3.85, 3.97]} />
      <Bx x={[3.4, 5.4]} y={[0, 1.05]} z={[4.5, 5.15]} m={pal.marble} />
      <LedLine x={[3.42, 5.38]} y={[0.02, 0.05]} z={[5.15, 5.18]} />
      <Bx x={[3.35, 5.45]} y={[1.05, 1.09]} z={[4.45, 5.2]} m={pal.walnut} />
      <Monitor p={[4.0, 1.09, 4.75]} r={180} />
      <TaskChair p={[4.4, 0, 4.15]} m={pal.leather} />
      <TableRound p={[4.0, 0, 6.3]} r={0.25} h={0.45} top={pal.marble} base={pal.brass} />
      <Plant p={[5.6, 1.09, 4.75]} h={0.3} s={0.35} light />

      {/* Sala de reunião: divisórias de vidro */}
      <Wall along="z" at={6.4} span={[0, 3.4]} h={H} m={pal.blackMatte} t={0.06} holes={[{ from: 0.05, to: 2.2, kind: "window", bottom: 0.02, top: H - 0.05 }, { from: 2.3, to: 3.3, kind: "open", top: 2.2 }]} />
      <Bx x={[6.37, 6.43]} y={[2.2, H]} z={[2.3, 3.3]} m={pal.glass} cast={false} />
      <Wall along="x" at={3.4} span={[6.4, W]} h={H} m={pal.walnut} />
      <TableOval p={[8.0, 0, 1.7]} w={2.1} d={1.1} />
      <Mobiliario arquivo="escritorio-mobiliario" />
      <Pendant p={[8.0, 1.95, 1.7]} r={0.6} />
      {[7.45, 8.0, 8.55].map((x) => (
        <group key={x}>
          {[1.39, 2.01].map((z) => (
            <group key={z}>
              <Bx x={[x - 0.105, x + 0.105]} y={[0.762, 0.773]} z={[z - 0.073, z + 0.073]} m={pal.leather} />
              <Bx x={[x - 0.099, x + 0.099]} y={[0.774, 0.780]} z={[z - 0.069, z + 0.069]} m={pal.porcelain} />
              <Bx x={[x + 0.12, x + 0.126]} y={[0.766, 0.772]} z={[z - 0.061, z + 0.061]} m={pal.brass} />
            </group>
          ))}
        </group>
      ))}
      <Plant p={[8.0, 0.75, 1.7]} h={0.2} s={0.35} light />

      {/* Sala executiva */}
      <Wall along="z" at={6.4} span={[3.4, D]} h={H} holes={[{ from: 4.0, to: 4.9, kind: "door", leaf: 1 }]} />
      <TableRect p={[8.0, 0, 5.0]} w={1.8} d={0.85} top={pal.walnut} legs={pal.walnut} />
      <Bx x={[7.2, 8.8]} y={[0, 0.7]} z={[5.3, 5.35]} m={pal.walnut} />
      <TaskChair p={[8.0, 0, 4.25]} m={pal.leather} />
      <Bx x={[7.0, 9.0]} y={[0.1, 2.3]} z={[3.46, 3.5]} m={pal.walnut} />
      <Bx x={[6.96, 7.0]} y={[0, 2.3]} z={[3.46, 3.8]} m={pal.walnut} />
      <Bx x={[9.0, 9.04]} y={[0, 2.3]} z={[3.46, 3.8]} m={pal.walnut} />
      {[0.1, 0.7, 1.3, 1.9, 2.28].map((y) => (
        <Bx key={y} x={[7.0, 9.0]} y={[y, y + 0.03]} z={[3.46, 3.8]} m={pal.walnut} />
      ))}
      {[0.68, 1.28, 1.88].map((y) => (
        <LedLine key={`l${y}`} x={[7.02, 8.98]} y={[y, y + 0.015]} z={[3.7, 3.75]} />
      ))}
      <Plant p={[7.4, 1.33, 3.62]} h={0.25} s={0.3} light />
      <Bx x={[8.2, 8.6]} y={[0.73, 1.03]} z={[3.55, 3.75]} m={pal.potLight} />

      {/* Luz */}
      <hemisphereLight args={["#ffe9cf", "#3a2a1c", 0.4]} />
      <ShadowSun pos={[3, 16, 6]} target={[4.8, 0, 3.6]} size={7} intensity={0.9} />
      <pointLight position={[8.0, 2.2, 1.7]} intensity={11} distance={6} decay={2} color="#ffd9a8" />
      <pointLight position={[4.4, 2.4, 1.8]} intensity={10} distance={7} decay={2} color="#ffe6c8" />
      <pointLight position={[4.4, 2.3, 5.6]} intensity={10} distance={7} decay={2} color="#ffd8a4" />
      <pointLight position={[8.0, 2.3, 5.2]} intensity={8} distance={6} decay={2} color="#ffd8a4" />
      <pointLight position={[1.2, 2.3, 1.4]} intensity={5} distance={5} decay={2} color="#ffe6c8" />
    </group>
  );
}

export const office: SceneSpec = {
  id: "escritorio",
  title: "Escritório e sala de reunião",
  note: "Estudo 3D a partir de planta genérica. Sem medidas do projeto.",
  Component: Office,
  overview: { pos: [13.5, 13, 14.5], look: [4.8, 0, 3.2] },
  plan: { center: [4.8, 3.6], size: [10.2, 7.8] },
  tour: [
    { t: 0, pos: [13.5, 13, 14.5], look: [4.8, 0, 3.2] },
    { t: .10, pos: [5.92, 1.6, 9.05], look: [5.91, 1.38, 5.7] },
    { t: .18, pos: [5.94, 1.55, 6.76], look: [4.15, 1.05, 4.55] },
    { t: .35, pos: [6.04, 1.6, 3.75], look: [4.81, 1.05, 1.62] },
    { t: .50, pos: [6.08, 1.58, 2.86], look: [3.70, 1.00, 1.45] },
    { t: .70, pos: [6.69, 1.49, 3.04], look: [8.19, 1.15, 1.36] },
    { t: .77, pos: [6.05, 1.55, 2.85], look: [5.97, 1.32, 5.62] },
    { t: .84, pos: [5.96, 1.57, 5.35], look: [5.92, 1.34, 7.31] },
    { t: .89, pos: [5.92, 1.57, 7.1], look: [5.91, 1.35, 8.65] },
    { t: .93, pos: [5.92, 1.60, 9.0], look: [5.04, 1.1, 5.3] },
    { t: 1, pos: [13.5, 13, 14.5], look: [4.8, 0, 3.2] },
  ],
  views: [
    { id: "geral", name: "Vista geral", pos: [13.5, 13, 14.5], look: [4.8, 0, 3.2] },
    { id: "recepcao", name: "Recepção", pos: [5.9, 1.6, 6.9], look: [3.9, 1.1, 4.3] },
    { id: "trabalho", name: "Área de trabalho", pos: [6.0, 1.65, 3.6], look: [3.4, 0.85, 1.2] },
    { id: "reuniao", name: "Sala de reunião", pos: [6.75, 1.6, 3.05], look: [8.4, 0.85, 1.1] },
    { id: "executiva", name: "Sala executiva", pos: [6.9, 1.6, 6.85], look: [8.6, 0.9, 4.2] },
  ],
};
