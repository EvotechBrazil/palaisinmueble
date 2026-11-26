import { palette } from "../materials";
import {
  Armchair,
  Backdrop,
  Bed,
  Bx,
  Chair,
  Curtain,
  Downlight,
  FloorLamp,
  Fridge,
  KitchenRun,
  LedLine,
  Nightstand,
  Pendant,
  Plant,
  Rug,
  ShadowSun,
  Shower,
  Sofa,
  Stool,
  TableRect,
  TableRound,
  Toilet,
  TvWall,
  Vanity,
  Wall,
  Wardrobe,
} from "../kit";
import type { SceneSpec } from "./types";

// Apartamento de 3 quartos a partir da planta genérica do infográfico.
// As medidas são de estudo: a planta não tem cotas.
// Interior: x 0–12,2; z 0–8,6. Fachada (varanda) em z = 0. Entrada em z = 8,6.

const H = 2.8;
const W = 12.2;
const D = 8.6;

function Apartment() {
  const pal = palette();
  return (
    <group>
      <Backdrop ground={-62} center={[6, 0, 4]} />

      {/* Pisos */}
      <Bx x={[0, W]} y={[-0.05, 0]} z={[0, D]} m={pal.floorOak} cast={false} />
      <Bx x={[0, 2.0]} y={[0, 0.005]} z={[4.2, 6.8]} m={pal.bathTiles} cast={false} />
      <Bx x={[2.0, 3.8]} y={[0, 0.005]} z={[5.4, 7.4]} m={pal.bathTiles} cast={false} />
      <Bx x={[8.6, W]} y={[-0.08, -0.03]} z={[-1.9, -0.2]} m={pal.travertine} cast={false} />
      <Bx x={[8.6, W + 0.2]} y={[-0.4, -0.08]} z={[-1.9, -0.2]} m={pal.stone} />

      {/* Forro: escondido na vista geral (ver Explorer). */}
      <group name="ceiling">
        <Bx x={[-0.2, W + 0.2]} y={[H, H + 0.06]} z={[-0.2, D + 0.2]} m={pal.ceiling} cast={false} />
        <LedLine x={[8.9, 11.9]} y={[H - 0.02, H - 0.005]} z={[0.25, 0.3]} />
        <LedLine x={[8.9, 11.9]} y={[H - 0.02, H - 0.005]} z={[8.3, 8.35]} />
        <LedLine x={[0.3, 3.3]} y={[H - 0.02, H - 0.005]} z={[3.9, 3.95]} />
        {[
          [9.6, 1.6],
          [11.2, 1.6],
          [9.6, 4.4],
          [11.2, 4.4],
          [4.2, 4.8],
          [6.4, 4.8],
          [5.0, 7.6],
          [7.0, 7.6],
          [1.8, 2.0],
          [4.9, 2.0],
          [7.3, 2.0],
          [1.0, 5.5],
          [2.9, 6.4],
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
          { from: 0.7, to: 2.9, kind: "window", bottom: 0.5 },
          { from: 4.0, to: 5.7, kind: "window", bottom: 0.5 },
          { from: 6.5, to: 8.2, kind: "window", bottom: 0.5 },
          { from: 9.0, to: 11.8, kind: "glass", bottom: 0, top: 2.6 },
        ]}
      />
      <Wall along="x" at={D} span={[-0.2, W + 0.2]} t={0.2} side={1} h={H} holes={[{ from: 9.4, to: 10.4, kind: "door" }]} />
      <Wall along="z" at={0} span={[0, D]} t={0.2} side={-1} h={H} />
      <Wall along="z" at={W} span={[0, D]} t={0.2} side={1} h={H} />

      {/* Paredes internas */}
      <Wall
        along="x"
        at={4.2}
        span={[0, 8.6]}
        h={H}
        holes={[
          { from: 0.4, to: 1.2, kind: "door", leaf: 1 },
          { from: 2.6, to: 3.4, kind: "door", leaf: -1 },
          { from: 5.2, to: 6.0, kind: "door", leaf: -1 },
          { from: 6.3, to: 7.1, kind: "door", leaf: -1 },
        ]}
      />
      <Wall along="z" at={3.6} span={[0, 4.2]} h={H} />
      <Wall along="z" at={6.1} span={[0, 4.2]} h={H} />
      <Wall along="z" at={8.6} span={[0, 4.2]} h={H} />
      <Wall along="z" at={2.0} span={[4.2, 7.4]} h={H} />
      <Wall along="x" at={6.8} span={[0, 2.0]} h={H} />
      <Wall along="x" at={5.4} span={[2.0, 3.8]} h={H} holes={[{ from: 2.5, to: 3.3, kind: "door", leaf: -1 }]} />
      <Wall along="z" at={3.8} span={[5.4, D]} h={H} />
      <Wall along="x" at={7.4} span={[2.0, 3.8]} h={H} />

      {/* Varanda */}
      <Bx x={[8.6, W]} y={[-0.03, 1.05]} z={[-1.92, -1.88]} m={pal.railing} cast={false} />
      <Bx x={[8.6, W]} y={[1.05, 1.08]} z={[-1.93, -1.87]} m={pal.brass} />
      <Bx x={[W - 0.02, W + 0.02]} y={[-0.03, 1.05]} z={[-1.9, -0.2]} m={pal.railing} cast={false} />
      <Armchair p={[9.5, 0, -1.05]} r={150} m={pal.linenWarm} />
      <Armchair p={[11.2, 0, -1.05]} r={-150} m={pal.linenWarm} />
      <TableRound p={[10.35, 0, -1.2]} r={0.3} h={0.45} top={pal.travertine} base={pal.brass} />
      <Plant p={[8.95, 0, -1.5]} h={1.4} s={1.1} light />

      {/* Estar */}
      <Rug x={[9.2, 11.8]} z={[0.8, 3.7]} />
      <Sofa p={[11.6, 0, 2.25]} r={-90} w={2.6} />
      <TableRound p={[10.15, 0, 2.25]} r={0.45} top={pal.travertine} base={pal.walnut} />
      <Plant p={[10.15, 0.42, 2.25]} h={0.25} s={0.35} light />
      <Armchair p={[9.55, 0, 3.75]} r={150} m={pal.leather} />
      <TvWall p={[8.67, 0, 2.25]} r={90} w={2.2} />
      <FloorLamp p={[11.85, 0, 0.5]} />
      <Plant p={[11.8, 0, 4.1]} h={1.4} s={0.9} />
      <Curtain p={[9.0, 0, 0.12]} w={0.6} h={2.62} />
      <Curtain p={[11.85, 0, 0.12]} w={0.6} h={2.62} />

      {/* Jantar */}
      <TableRect p={[10.4, 0, 6.1]} w={1.0} d={2.0} top={pal.walnut} />
      {[5.5, 6.1, 6.7].map((z) => (
        <group key={z}>
          <Chair p={[9.65, 0, z]} r={90} />
          <Chair p={[11.15, 0, z]} r={-90} />
        </group>
      ))}
      <Pendant p={[10.4, 1.85, 6.1]} r={0.5} />
      <Plant p={[10.4, 0.75, 6.1]} h={0.25} s={0.3} light />
      <Bx x={[11.75, W]} y={[0.15, 0.8]} z={[7.0, 8.4]} m={pal.walnut} />

      {/* Cozinha */}
      <KitchenRun p={[8.2, 0, D]} r={180} w={4.4} cooktop={1.4} sink={2.8} />
      <Fridge p={[4.2, 0, 5.95]} r={90} />
      <Bx x={[5.2, 7.6]} y={[0, 0.9]} z={[6.35, 7.2]} m={pal.walnut} />
      <Bx x={[5.15, 7.65]} y={[0.9, 0.95]} z={[6.3, 7.25]} m={pal.marble} />
      {[5.7, 6.4, 7.1].map((x) => (
        <Stool key={x} p={[x, 0, 6.05]} />
      ))}
      <Pendant p={[6.4, 2.0, 6.8]} r={0.3} />

      {/* Suíte */}
      <Bed p={[1.1, 0, 2.0]} r={90} w={1.8} l={2.1} throwM={pal.sage} pillows={2} />
      <Nightstand p={[0.3, 0, 0.75]} r={90} />
      <Nightstand p={[0.3, 0, 3.25]} r={90} />
      <Rug x={[1.6, 3.3]} z={[0.8, 3.2]} />
      <Wardrobe p={[3.25, 0, 2.0]} r={-90} w={2.4} />
      <Curtain p={[0.55, 0, 0.12]} w={0.5} h={2.5} />
      <Curtain p={[3.05, 0, 0.12]} w={0.5} h={2.5} />

      {/* Quarto 1 */}
      <Bed p={[4.78, 0, 1.9]} r={90} w={1.4} l={1.95} throwM={pal.terracotta} pillows={2} />
      <Nightstand p={[3.85, 0, 0.9]} r={90} />
      <Wardrobe p={[4.45, 0, 3.84]} r={180} w={1.4} />
      <Curtain p={[3.9, 0, 0.12]} w={0.4} h={2.5} />
      <Curtain p={[5.8, 0, 0.12]} w={0.4} h={2.5} />

      {/* Quarto 2 */}
      <Bed p={[7.5, 0, 1.4]} r={-90} w={1.2} l={1.95} throwM={pal.dusty} pillows={1} />
      <Nightstand p={[8.3, 0, 2.5]} r={-90} />
      <TableRect p={[7.2, 0, 3.3]} w={1.1} d={0.55} top={pal.oakLight} legs={pal.brass} />
      <Chair p={[7.2, 0, 2.75]} />
      <Curtain p={[6.4, 0, 0.12]} w={0.4} h={2.5} />
      <Curtain p={[8.3, 0, 0.12]} w={0.4} h={2.5} />

      {/* Banheiro da suíte */}
      <Vanity p={[0.0, 0, 5.45]} r={90} w={0.9} />
      <Toilet p={[1.6, 0, 6.35]} r={-90} />
      <Shower x={[0.02, 1.2]} z={[6.0, 6.78]} glass={{ along: "x", at: 6.0 }} />
      <Bx x={[0, 0.02]} y={[0, 2.4]} z={[4.2, 6.8]} m={pal.bathTiles} cast={false} />

      {/* Banheiro social */}
      <Vanity p={[3.74, 0, 6.2]} r={-90} w={1.0} />
      <Toilet p={[3.3, 0, 7.1]} r={180} />
      <Shower x={[2.02, 2.95]} z={[6.55, 7.38]} glass={{ along: "x", at: 6.55 }} />
      <Bx x={[2.06, 2.08]} y={[0, 2.4]} z={[5.46, 7.34]} m={pal.bathTiles} cast={false} />
      <Bx x={[2.06, 3.74]} y={[0, 2.4]} z={[7.32, 7.34]} m={pal.bathTiles} cast={false} />

      {/* Corredor e hall */}
      <Bx x={[2.04, 2.08]} y={[0.9, 2.0]} z={[4.4, 5.3]} m={pal.slats} />

      {/* Luz */}
      <hemisphereLight args={["#ffe9cf", "#3a2a1c", 0.35]} />
      <ShadowSun pos={[4, 16, 7]} target={[6, 0, 4]} size={9} intensity={0.9} />
      <pointLight position={[10.4, 2.3, 2.4]} intensity={14} distance={9} decay={2} color="#ffd9a8" />
      <pointLight position={[10.4, 1.6, 6.1]} intensity={9} distance={6} decay={2} color="#ffcf90" />
      <pointLight position={[6.2, 2.3, 6.8]} intensity={10} distance={7} decay={2} color="#ffe1b8" />
      <pointLight position={[1.8, 2.2, 2.0]} intensity={8} distance={6} decay={2} color="#ffd29a" />
      <pointLight position={[6.0, 2.3, 2.0]} intensity={7} distance={7} decay={2} color="#ffd8a6" />
      <pointLight position={[1.4, 2.3, 5.6]} intensity={4} distance={4} decay={2} color="#fff0dc" />
    </group>
  );
}

export const apartment: SceneSpec = {
  id: "apartamento",
  title: "Residência de 3 quartos",
  note: "Estudo 3D a partir de planta genérica. Sem medidas do projeto.",
  Component: Apartment,
  overview: { pos: [15.5, 15, 17], look: [6.1, 0, 3.6] },
  plan: { center: [6.1, 3.5], size: [13.4, 12.2] },
  tour: [
    { t: 0, pos: [15.5, 15, 17], look: [6.1, 0, 3.6] },
    { t: 0.12, pos: [12.5, 7.5, 15], look: [9.9, 0.6, 6.5] },
    { t: 0.22, pos: [9.9, 1.6, 10.2], look: [9.9, 1.3, 5.5] },
    { t: 0.32, pos: [9.9, 1.6, 7.4], look: [10.4, 1.25, 1.0] },
    { t: 0.44, pos: [10.4, 1.6, 1.2], look: [10.4, 1.05, -6] },
    { t: 0.54, pos: [9.7, 1.6, 4.8], look: [6.0, 1.0, 7.0] },
    { t: 0.64, pos: [7.6, 1.6, 4.8], look: [3.0, 1.45, 4.8] },
    { t: 0.72, pos: [3.0, 1.6, 4.85], look: [3.0, 1.3, 2.4] },
    { t: 0.84, pos: [3.0, 1.6, 3.45], look: [0.7, 0.85, 1.9] },
    { t: 0.92, pos: [3.0, 6.5, 6.0], look: [3.0, 0, 2.5] },
    { t: 1, pos: [-5.5, 15, 15.5], look: [6.1, 0, 3.6] },
  ],
  views: [
    { id: "geral", name: "Vista geral", pos: [15.5, 15, 17], look: [6.1, 0, 3.6] },
    { id: "sala", name: "Sala", pos: [10.6, 1.6, 8.1], look: [10.3, 1.25, 1.2] },
    { id: "varanda", name: "Varanda", pos: [10.4, 1.6, 0.9], look: [10.4, 1.1, -8] },
    { id: "cozinha", name: "Cozinha", pos: [9.3, 1.65, 4.9], look: [5.6, 0.95, 7.4] },
    { id: "suite", name: "Suíte", pos: [2.35, 1.6, 3.75], look: [0.6, 0.75, 1.6] },
    { id: "banho-suite", name: "Banho da suíte", pos: [1.55, 1.6, 4.55], look: [0.5, 1.05, 6.2] },
    { id: "quarto1", name: "Quarto 1", pos: [5.75, 1.6, 0.45], look: [4.2, 0.7, 2.6] },
    { id: "quarto2", name: "Quarto 2", pos: [6.45, 1.6, 0.4], look: [7.7, 0.75, 2.6] },
    { id: "banho-social", name: "Banho social", pos: [2.95, 1.6, 5.75], look: [2.4, 1.0, 7.2] },
  ],
};
