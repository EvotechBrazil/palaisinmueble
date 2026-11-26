import { useMemo, type ReactNode } from "react";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";
import { palette } from "./materials";

// Convenção: metros. x para a direita, z para baixo na planta, y para cima.
// "Bx" recebe extensões (início e fim em cada eixo) em vez de centro e tamanho,
// porque assim a planta passa direto para o código.

export type Range = [number, number];
export type V3 = [number, number, number];

const boxCache = new Map<string, THREE.BoxGeometry>();

function worldBox(w: number, h: number, d: number) {
  const key = `${w.toFixed(3)}|${h.toFixed(3)}|${d.toFixed(3)}`;
  const hit = boxCache.get(key);
  if (hit) return hit;
  const geometry = new THREE.BoxGeometry(w, h, d);
  const uv = geometry.attributes.uv as THREE.BufferAttribute;
  // Ordem das faces do BoxGeometry: +x, -x, +y, -y, +z, -z (4 vértices cada).
  const dims: [number, number][] = [
    [d, h],
    [d, h],
    [w, d],
    [w, d],
    [w, h],
    [w, h],
  ];
  for (let face = 0; face < 6; face += 1) {
    for (let vertex = 0; vertex < 4; vertex += 1) {
      const index = face * 4 + vertex;
      uv.setXY(index, uv.getX(index) * dims[face][0], uv.getY(index) * dims[face][1]);
    }
  }
  boxCache.set(key, geometry);
  return geometry;
}

type BxProps = {
  x: Range;
  y: Range;
  z: Range;
  m: THREE.Material;
  cast?: boolean;
  receive?: boolean;
};

export function Bx({ x, y, z, m, cast = true, receive = true }: BxProps) {
  const w = Math.abs(x[1] - x[0]);
  const h = Math.abs(y[1] - y[0]);
  const d = Math.abs(z[1] - z[0]);
  const geometry = useMemo(() => worldBox(w, h, d), [w, h, d]);
  return (
    <mesh
      geometry={geometry}
      material={m}
      position={[(x[0] + x[1]) / 2, (y[0] + y[1]) / 2, (z[0] + z[1]) / 2]}
      castShadow={cast}
      receiveShadow={receive}
    />
  );
}

/** Grupo posicionado e girado em torno de y (graus). */
export function At({ p, r = 0, children }: { p: V3; r?: number; children: ReactNode }) {
  return (
    <group position={p} rotation-y={(r * Math.PI) / 180}>
      {children}
    </group>
  );
}

export function Soft({
  p,
  s,
  m,
  radius = 0.06,
}: {
  p: V3;
  s: V3;
  m: THREE.Material;
  radius?: number;
}) {
  return (
    <RoundedBox args={s} radius={Math.min(radius, Math.min(...s) / 2 - 0.001)} smoothness={3} position={p} castShadow receiveShadow>
      <primitive object={m} attach="material" />
    </RoundedBox>
  );
}

export function Cyl({
  p,
  r,
  h,
  m,
  top,
  seg = 32,
}: {
  p: V3;
  r: number;
  h: number;
  m: THREE.Material;
  top?: number;
  seg?: number;
}) {
  return (
    <mesh position={p} castShadow receiveShadow material={m}>
      <cylinderGeometry args={[top ?? r, r, h, seg]} />
    </mesh>
  );
}

// ---------- Paredes ----------

export type Hole = {
  from: number;
  to: number;
  kind: "door" | "window" | "glass" | "open";
  bottom?: number;
  top?: number;
  leaf?: 1 | -1;
};

type WallProps = {
  /** Linha da parede: "x" corre ao longo de x numa posição z; "z" corre ao longo de z numa posição x. */
  along: "x" | "z";
  at: number;
  span: Range;
  t?: number;
  h?: number;
  holes?: Hole[];
  m?: THREE.Material;
  /** Lado da espessura: 0 centraliza, 1 cresce para +, -1 cresce para -. */
  side?: 0 | 1 | -1;
};

export function Wall({ along, at, span, t = 0.12, h = 2.8, holes = [], m, side = 0 }: WallProps) {
  const pal = palette();
  const material = m ?? pal.paint;
  const offset: Range = side === 0 ? [at - t / 2, at + t / 2] : side === 1 ? [at, at + t] : [at - t, at];
  const sorted = [...holes].sort((a, b) => a.from - b.from);
  const parts: ReactNode[] = [];
  const piece = (a: number, b: number, y: Range, key: string, mat = material) => {
    if (b - a < 0.001 || y[1] - y[0] < 0.001) return;
    const run: Range = [a, b];
    parts.push(
      along === "x" ? (
        <Bx key={key} x={run} y={y} z={offset} m={mat} />
      ) : (
        <Bx key={key} x={offset} y={y} z={run} m={mat} />
      ),
    );
  };

  let cursor = span[0];
  sorted.forEach((hole, index) => {
    piece(cursor, hole.from, [0, h], `s${index}`);
    const bottom = hole.bottom ?? (hole.kind === "window" ? 0.9 : 0);
    const top = hole.top ?? (hole.kind === "door" ? 2.15 : hole.kind === "glass" ? 2.55 : hole.kind === "open" ? h : 2.45);
    piece(hole.from, hole.to, [0, bottom], `b${index}`);
    piece(hole.from, hole.to, [top, h], `t${index}`);
    parts.push(<Opening key={`o${index}`} along={along} offset={offset} hole={{ ...hole, bottom, top }} />);
    cursor = hole.to;
  });
  piece(cursor, span[1], [0, h], "end");
  return <group>{parts}</group>;
}

function Opening({ along, offset, hole }: { along: "x" | "z"; offset: Range; hole: Required<Pick<Hole, "bottom" | "top">> & Hole }) {
  const pal = palette();
  const mid = (offset[0] + offset[1]) / 2;
  const frame = 0.04;
  const run = (a: number, b: number, y: Range, depth: Range, m: THREE.Material, key: string) =>
    along === "x" ? <Bx key={key} x={[a, b]} y={y} z={depth} m={m} /> : <Bx key={key} x={depth} y={y} z={[a, b]} m={m} />;

  if (hole.kind === "open") return null;

  if (hole.kind === "door") {
    const trim: Range = [offset[0] - 0.015, offset[1] + 0.015];
    const parts = [
      run(hole.from, hole.from + frame, [0, hole.top], trim, pal.oakLight, "l"),
      run(hole.to - frame, hole.to, [0, hole.top], trim, pal.oakLight, "r"),
      run(hole.from, hole.to, [hole.top - frame, hole.top], trim, pal.oakLight, "t"),
    ];
    if (hole.leaf) {
      // Folha aberta a 90 graus, encostada no batente inicial.
      const width = hole.to - hole.from - frame * 2;
      const hinge = hole.from + frame;
      const dir = hole.leaf;
      parts.push(
        along === "x" ? (
          <Bx key="leaf" x={[hinge, hinge + 0.04]} y={[0.01, hole.top - frame]} z={dir > 0 ? [mid, mid + width] : [mid - width, mid]} m={pal.oakLight} />
        ) : (
          <Bx key="leaf" x={dir > 0 ? [mid, mid + width] : [mid - width, mid]} y={[0.01, hole.top - frame]} z={[hinge, hinge + 0.04]} m={pal.oakLight} />
        ),
      );
    }
    return <group>{parts}</group>;
  }

  // Janela ou porta de vidro: caixilho preto fino e vidro.
  const glassDepth: Range = [mid - 0.006, mid + 0.006];
  const frameDepth: Range = [mid - 0.035, mid + 0.035];
  const span = hole.to - hole.from;
  const mullions = Math.max(1, Math.round(span / 1.2));
  const parts: ReactNode[] = [
    run(hole.from, hole.to, [hole.bottom, hole.top], glassDepth, pal.glass, "g"),
    run(hole.from, hole.to, [hole.bottom, hole.bottom + frame], frameDepth, pal.blackMatte, "fb"),
    run(hole.from, hole.to, [hole.top - frame, hole.top], frameDepth, pal.blackMatte, "ft"),
  ];
  for (let index = 0; index <= mullions; index += 1) {
    const at = hole.from + (span * index) / mullions;
    const a = Math.max(hole.from, at - frame / 2);
    const b = Math.min(hole.to, at + frame / 2);
    parts.push(run(a, b, [hole.bottom, hole.top], frameDepth, pal.blackMatte, `m${index}`));
  }
  return <group>{parts}</group>;
}

// ---------- Luzes ----------

/** Spot embutido no forro: disco que brilha. A luz real fica com as poucas pointLights da cena. */
export function Downlight({ x, z, y = 2.79 }: { x: number; z: number; y?: number }) {
  const pal = palette();
  return (
    <mesh position={[x, y, z]} rotation-x={Math.PI / 2} material={pal.ledWarm}>
      <circleGeometry args={[0.05, 20]} />
    </mesh>
  );
}

export function LedLine({ x, y, z }: { x: Range; y: Range; z: Range }) {
  const pal = palette();
  return <Bx x={x} y={y} z={z} m={pal.ledGold} cast={false} receive={false} />;
}

// ---------- Móveis ----------

export function Rug({ x, z, m }: { x: Range; z: Range; m?: THREE.Material }) {
  const pal = palette();
  const w = x[1] - x[0];
  const d = z[1] - z[0];
  return (
    <mesh position={[(x[0] + x[1]) / 2, 0.006, (z[0] + z[1]) / 2]} rotation-x={-Math.PI / 2} material={m ?? pal.rug} receiveShadow>
      <planeGeometry args={[w, d]} />
    </mesh>
  );
}

/** Sofá com o encosto voltado para -z do grupo local. Frente para +z. */
export function Sofa({ p, r = 0, w = 2.4, m, accent }: { p: V3; r?: number; w?: number; m?: THREE.Material; accent?: THREE.Material }) {
  const pal = palette();
  const fabric = m ?? pal.linen;
  const pillow = accent ?? pal.sage;
  const d = 0.95;
  const seats = w > 2 ? 3 : 2;
  const inner = w - 0.4;
  return (
    <At p={p} r={r}>
      <Soft p={[0, 0.2, 0]} s={[w, 0.3, d]} m={fabric} radius={0.04} />
      <Soft p={[0, 0.55, -d / 2 + 0.12]} s={[w, 0.5, 0.24]} m={fabric} radius={0.08} />
      <Soft p={[-w / 2 + 0.1, 0.42, 0]} s={[0.2, 0.36, d]} m={fabric} radius={0.08} />
      <Soft p={[w / 2 - 0.1, 0.42, 0]} s={[0.2, 0.36, d]} m={fabric} radius={0.08} />
      {Array.from({ length: seats }, (_, index) => (
        <Soft
          key={index}
          p={[-inner / 2 + (inner / seats) * (index + 0.5), 0.42, 0.07]}
          s={[inner / seats - 0.02, 0.16, d - 0.3]}
          m={fabric}
          radius={0.06}
        />
      ))}
      <Soft p={[-inner / 2 + 0.25, 0.62, -d / 2 + 0.3]} s={[0.42, 0.38, 0.14]} m={pillow} radius={0.06} />
      <Soft p={[inner / 2 - 0.25, 0.62, -d / 2 + 0.3]} s={[0.42, 0.38, 0.14]} m={pillow} radius={0.06} />
      <Bx x={[-w / 2 + 0.05, -w / 2 + 0.1]} y={[0, 0.05]} z={[-d / 2 + 0.05, d / 2 - 0.05]} m={pal.walnut} />
      <Bx x={[w / 2 - 0.1, w / 2 - 0.05]} y={[0, 0.05]} z={[-d / 2 + 0.05, d / 2 - 0.05]} m={pal.walnut} />
    </At>
  );
}

export function Armchair({ p, r = 0, m }: { p: V3; r?: number; m?: THREE.Material }) {
  const pal = palette();
  const fabric = m ?? pal.linen;
  return (
    <At p={p} r={r}>
      <Soft p={[0, 0.25, 0]} s={[0.8, 0.3, 0.8]} m={fabric} radius={0.08} />
      <Soft p={[0, 0.58, -0.3]} s={[0.8, 0.5, 0.2]} m={fabric} radius={0.09} />
      <Soft p={[-0.35, 0.45, 0]} s={[0.12, 0.25, 0.75]} m={fabric} radius={0.05} />
      <Soft p={[0.35, 0.45, 0]} s={[0.12, 0.25, 0.75]} m={fabric} radius={0.05} />
      <Cyl p={[-0.32, 0.05, 0.32]} r={0.02} h={0.1} m={pal.brass} />
      <Cyl p={[0.32, 0.05, 0.32]} r={0.02} h={0.1} m={pal.brass} />
      <Cyl p={[-0.32, 0.05, -0.32]} r={0.02} h={0.1} m={pal.brass} />
      <Cyl p={[0.32, 0.05, -0.32]} r={0.02} h={0.1} m={pal.brass} />
    </At>
  );
}

/** Cadeira com o encosto em -z local. */
export function Chair({ p, r = 0, m, legs }: { p: V3; r?: number; m?: THREE.Material; legs?: THREE.Material }) {
  const pal = palette();
  const seat = m ?? pal.linenWarm;
  const leg = legs ?? pal.brass;
  return (
    <At p={p} r={r}>
      <Soft p={[0, 0.47, 0]} s={[0.46, 0.07, 0.46]} m={seat} radius={0.03} />
      <Soft p={[0, 0.78, -0.21]} s={[0.44, 0.5, 0.05]} m={seat} radius={0.025} />
      {[
        [-0.19, -0.19],
        [0.19, -0.19],
        [-0.19, 0.19],
        [0.19, 0.19],
      ].map(([x, z]) => (
        <Cyl key={`${x}${z}`} p={[x, 0.22, z]} r={0.014} h={0.44} m={leg} seg={10} />
      ))}
    </At>
  );
}

/** Cadeira de escritório giratória. */
export function TaskChair({ p, r = 0, m }: { p: V3; r?: number; m?: THREE.Material }) {
  const pal = palette();
  const seat = m ?? pal.blackMatte;
  return (
    <At p={p} r={r}>
      <Soft p={[0, 0.48, 0]} s={[0.5, 0.08, 0.48]} m={seat} radius={0.03} />
      <Soft p={[0, 0.86, -0.24]} s={[0.46, 0.6, 0.06]} m={seat} radius={0.03} />
      <Cyl p={[0, 0.25, 0]} r={0.025} h={0.42} m={pal.chrome} seg={12} />
      <Cyl p={[0, 0.04, 0]} r={0.3} top={0.3} h={0.03} m={pal.chrome} seg={5} />
    </At>
  );
}

export function TableRect({ p, w, d, h = 0.75, top, legs }: { p: V3; w: number; d: number; h?: number; top?: THREE.Material; legs?: THREE.Material }) {
  const pal = palette();
  const leg = legs ?? pal.walnut;
  const inset = 0.08;
  return (
    <At p={p}>
      <Bx x={[-w / 2, w / 2]} y={[h - 0.04, h]} z={[-d / 2, d / 2]} m={top ?? pal.walnut} />
      {[
        [-w / 2 + inset, -d / 2 + inset],
        [w / 2 - inset, -d / 2 + inset],
        [-w / 2 + inset, d / 2 - inset],
        [w / 2 - inset, d / 2 - inset],
      ].map(([x, z]) => (
        <Bx key={`${x}${z}`} x={[x - 0.03, x + 0.03]} y={[0, h - 0.04]} z={[z - 0.03, z + 0.03]} m={leg} />
      ))}
    </At>
  );
}

export function TableRound({ p, r, h = 0.42, top, base }: { p: V3; r: number; h?: number; top?: THREE.Material; base?: THREE.Material }) {
  const pal = palette();
  return (
    <At p={p}>
      <Cyl p={[0, h - 0.03, 0]} r={r} h={0.06} m={top ?? pal.walnut} seg={48} />
      <Cyl p={[0, (h - 0.06) / 2, 0]} r={r * 0.35} top={r * 0.25} h={h - 0.06} m={base ?? pal.walnut} seg={32} />
    </At>
  );
}

/** Mesa oval: tampo elíptico de mármore com base central. */
export function TableOval({ p, w, d, h = 0.75 }: { p: V3; w: number; d: number; h?: number }) {
  const pal = palette();
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.absellipse(0, 0, w / 2, d / 2, 0, Math.PI * 2, false, 0);
    const extruded = new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 2, curveSegments: 64 });
    extruded.rotateX(-Math.PI / 2);
    return extruded;
  }, [w, d]);
  return (
    <At p={p}>
      <mesh geometry={geometry} material={pal.marble} position={[0, h - 0.05, 0]} castShadow receiveShadow />
      <Bx x={[-w * 0.28, w * 0.28]} y={[0, h - 0.05]} z={[-0.12, 0.12]} m={pal.walnut} />
    </At>
  );
}

/** Cama com a cabeceira em -z local. */
export function Bed({ p, r = 0, w = 1.8, l = 2.1, throwM, pillows = 2 }: { p: V3; r?: number; w?: number; l?: number; throwM?: THREE.Material; pillows?: number }) {
  const pal = palette();
  return (
    <At p={p} r={r}>
      <Bx x={[-w / 2, w / 2]} y={[0.05, 0.32]} z={[-l / 2, l / 2]} m={pal.walnut} />
      <Soft p={[0, 1.0 / 2 + 0.05, -l / 2 - 0.06]} s={[w + 0.3, 1.1, 0.12]} m={pal.linenWarm} radius={0.05} />
      <Soft p={[0, 0.44, 0]} s={[w - 0.04, 0.24, l - 0.04]} m={pal.porcelain} radius={0.08} />
      <Soft p={[0, 0.48, l * 0.12]} s={[w + 0.02, 0.2, l * 0.76]} m={pal.linen} radius={0.08} />
      <Soft p={[0, 0.56, l * 0.32]} s={[w + 0.04, 0.06, l * 0.28]} m={throwM ?? pal.sage} radius={0.03} />
      {Array.from({ length: pillows }, (_, index) => {
        const span = w - 0.3;
        const x = pillows === 1 ? 0 : -span / 2 + (span / (pillows - 1)) * index;
        return <Soft key={index} p={[x, 0.66, -l / 2 + 0.28]} s={[pillows === 1 ? 0.7 : Math.min(0.7, span / pillows + 0.1), 0.2, 0.36]} m={pal.porcelain} radius={0.08} />;
      })}
    </At>
  );
}

export function Nightstand({ p, r = 0, lamp = true }: { p: V3; r?: number; lamp?: boolean }) {
  const pal = palette();
  return (
    <At p={p} r={r}>
      <Bx x={[-0.25, 0.25]} y={[0.05, 0.55]} z={[-0.2, 0.2]} m={pal.walnut} />
      <Bx x={[-0.2, 0.2]} y={[0.3, 0.31]} z={[0.2, 0.205]} m={pal.brass} />
      {lamp ? <TableLamp p={[0, 0.55, 0]} /> : null}
    </At>
  );
}

export function TableLamp({ p }: { p: V3 }) {
  const pal = palette();
  return (
    <At p={p}>
      <Cyl p={[0, 0.12, 0]} r={0.07} top={0.05} h={0.24} m={pal.potLight} seg={20} />
      <Cyl p={[0, 0.34, 0]} r={0.15} top={0.12} h={0.2} m={pal.lampShade} seg={24} />
    </At>
  );
}

export function FloorLamp({ p, r = 0 }: { p: V3; r?: number }) {
  const pal = palette();
  const curve = useMemo(
    () => new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0.05, 0), new THREE.Vector3(0, 2.3, 0), new THREE.Vector3(0, 1.9, 1.1)),
    [],
  );
  return (
    <At p={p} r={r}>
      <Cyl p={[0, 0.02, 0]} r={0.16} h={0.04} m={pal.blackMatte} />
      <mesh material={pal.brass} castShadow>
        <tubeGeometry args={[curve, 32, 0.012, 8, false]} />
      </mesh>
      <mesh position={[0, 1.82, 1.1]} material={pal.brass} castShadow>
        <sphereGeometry args={[0.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
      <mesh position={[0, 1.8, 1.1]} rotation-x={Math.PI / 2} material={pal.lampShade}>
        <circleGeometry args={[0.18, 24]} />
      </mesh>
    </At>
  );
}

export function Pendant({ p, r = 0.45 }: { p: V3; r?: number }) {
  const pal = palette();
  return (
    <At p={p}>
      <mesh rotation-x={Math.PI / 2} material={pal.ledGold}>
        <torusGeometry args={[r, 0.015, 8, 64]} />
      </mesh>
      <mesh rotation-x={Math.PI / 2} position={[0, 0.002, 0]} material={pal.brass}>
        <torusGeometry args={[r, 0.022, 8, 64]} />
      </mesh>
    </At>
  );
}

/** Planta em vaso: folhas como elipsoides achatados. */
export function Plant({ p, h = 1.1, s = 1, light = false }: { p: V3; h?: number; s?: number; light?: boolean }) {
  const pal = palette();
  const leaves = useMemo(() => {
    const random = (() => {
      let value = Math.round(p[0] * 97 + p[2] * 31 + 7);
      return () => {
        value = (value * 16807) % 2147483647;
        return (value - 1) / 2147483646;
      };
    })();
    return Array.from({ length: 24 }, () => {
      const angle = random() * Math.PI * 2;
      const tilt = 0.25 + random() * 0.65;
      const height = h * (0.4 + random() * 0.6);
      return { angle, tilt, height, size: 0.07 + random() * 0.06 };
    });
  }, [h, p]);
  return (
    <At p={p}>
      <group scale={s}>
        <Cyl p={[0, 0.2, 0]} r={0.17} top={0.2} h={0.4} m={pal.pot} />
        {leaves.map((leaf, index) => (
          <group key={index} position={[0, 0.35, 0]} rotation={[0, leaf.angle, leaf.tilt]}>
            <mesh position={[0, leaf.height * 0.55, 0]} scale={[leaf.size, leaf.height * 0.42, leaf.size * 0.18]} material={index % 3 === 0 && light ? pal.plantLight : pal.plant} castShadow>
              <sphereGeometry args={[1, 10, 8]} />
            </mesh>
          </group>
        ))}
      </group>
    </At>
  );
}

/** Cortina leve com pregas, ao longo de x (local). */
export function Curtain({ p, r = 0, w, h = 2.6 }: { p: V3; r?: number; w: number; h?: number }) {
  const pal = palette();
  const geometry = useMemo(() => {
    const plane = new THREE.PlaneGeometry(w, h, Math.max(8, Math.round(w * 24)), 1);
    const position = plane.attributes.position as THREE.BufferAttribute;
    for (let index = 0; index < position.count; index += 1) {
      position.setZ(index, Math.sin(position.getX(index) * 22) * 0.035);
    }
    plane.computeVertexNormals();
    return plane;
  }, [w, h]);
  return <mesh geometry={geometry} material={pal.curtain} position={[p[0], p[1] + h / 2, p[2]]} rotation-y={(r * Math.PI) / 180} />;
}

/** Armário alto com portas em ripas finas. Frente em +z local. */
export function Wardrobe({ p, r = 0, w, h = 2.5, d = 0.6 }: { p: V3; r?: number; w: number; h?: number; d?: number }) {
  const pal = palette();
  const doors = Math.max(2, Math.round(w / 0.55));
  return (
    <At p={p} r={r}>
      <Bx x={[-w / 2, w / 2]} y={[0, h]} z={[-d / 2, d / 2]} m={pal.walnut} />
      {Array.from({ length: doors - 1 }, (_, index) => {
        const x = -w / 2 + (w / doors) * (index + 1);
        return <Bx key={index} x={[x - 0.004, x + 0.004]} y={[0.05, h - 0.05]} z={[d / 2, d / 2 + 0.004]} m={pal.blackMatte} cast={false} />;
      })}
      {Array.from({ length: doors }, (_, index) => {
        const x = -w / 2 + (w / doors) * (index + 0.5) + (index % 2 === 0 ? 0.2 : -0.2) * (w / doors);
        return <Bx key={`h${index}`} x={[x - 0.008, x + 0.008]} y={[1.0, 1.4]} z={[d / 2, d / 2 + 0.02]} m={pal.brass} cast={false} />;
      })}
    </At>
  );
}

/** Rack baixo com TV. Frente em +z local. */
export function TvWall({ p, r = 0, w = 2.0 }: { p: V3; r?: number; w?: number }) {
  const pal = palette();
  return (
    <At p={p} r={r}>
      <Bx x={[-w / 2, w / 2]} y={[0.12, 0.5]} z={[0, 0.42]} m={pal.walnut} />
      <Bx x={[-w / 2 + 0.05, w / 2 - 0.05]} y={[0, 0.12]} z={[0.05, 0.37]} m={pal.blackMatte} />
      <Bx x={[-0.72, 0.72]} y={[0.95, 1.77]} z={[0.02, 0.05]} m={pal.screen} />
      <Plant p={[w / 2 - 0.25, 0.5, 0.2]} h={0.5} s={0.5} light />
    </At>
  );
}

/** Bancada de cozinha ao longo de x local, frente em +z. */
export function KitchenRun({ p, r = 0, w, cooktop, sink, upper = true }: { p: V3; r?: number; w: number; cooktop?: number; sink?: number; upper?: boolean }) {
  const pal = palette();
  return (
    <At p={p} r={r}>
      <Bx x={[0, w]} y={[0.1, 0.88]} z={[0, 0.6]} m={pal.cabinetDark} />
      <Bx x={[0, w]} y={[0, 0.1]} z={[0.05, 0.55]} m={pal.blackMatte} />
      <Bx x={[0, w]} y={[0.88, 0.92]} z={[0, 0.62]} m={pal.marble} />
      {Array.from({ length: Math.round(w / 0.6) - 1 }, (_, index) => {
        const x = (w / Math.round(w / 0.6)) * (index + 1);
        return <Bx key={index} x={[x - 0.003, x + 0.003]} y={[0.12, 0.86]} z={[0.6, 0.603]} m={pal.blackMatte} cast={false} />;
      })}
      {cooktop !== undefined ? <Bx x={[cooktop - 0.35, cooktop + 0.35]} y={[0.92, 0.925]} z={[0.08, 0.55]} m={pal.screen} cast={false} /> : null}
      {sink !== undefined ? (
        <group>
          <Bx x={[sink - 0.35, sink + 0.35]} y={[0.86, 0.922]} z={[0.12, 0.5]} m={pal.steel} cast={false} />
          <Cyl p={[sink, 1.1, 0.06]} r={0.012} h={0.36} m={pal.brass} />
          <Bx x={[sink - 0.01, sink + 0.01]} y={[1.26, 1.28]} z={[0.06, 0.24]} m={pal.brass} />
        </group>
      ) : null}
      {upper ? (
        <group>
          <Bx x={[0, w]} y={[1.55, 2.3]} z={[0, 0.36]} m={pal.oakLight} />
          <LedLine x={[0.02, w - 0.02]} y={[1.53, 1.55]} z={[0.3, 0.34]} />
          <Bx x={[0, w]} y={[0.92, 1.55]} z={[0, 0.012]} m={pal.marble} cast={false} />
        </group>
      ) : null}
    </At>
  );
}

export function Fridge({ p, r = 0 }: { p: V3; r?: number }) {
  const pal = palette();
  return (
    <At p={p} r={r}>
      <Bx x={[-0.38, 0.38]} y={[0, 2.1]} z={[-0.3, 0.33]} m={pal.steel} />
      <Bx x={[-0.003, 0.003]} y={[0.05, 2.05]} z={[0.33, 0.335]} m={pal.blackMatte} cast={false} />
      <Bx x={[-0.06, -0.04]} y={[0.9, 1.5]} z={[0.33, 0.37]} m={pal.chrome} />
      <Bx x={[0.04, 0.06]} y={[0.9, 1.5]} z={[0.33, 0.37]} m={pal.chrome} />
    </At>
  );
}

export function Stool({ p }: { p: V3 }) {
  const pal = palette();
  return (
    <At p={p}>
      <Cyl p={[0, 0.66, 0]} r={0.19} h={0.06} m={pal.leather} seg={24} />
      <Cyl p={[0, 0.33, 0]} r={0.025} h={0.63} m={pal.brass} seg={10} />
      <Cyl p={[0, 0.01, 0]} r={0.18} h={0.02} m={pal.brass} seg={24} />
    </At>
  );
}

/** Pia com bancada, espelho e luz atrás. Frente em +z local. */
export function Vanity({ p, r = 0, w = 1.2 }: { p: V3; r?: number; w?: number }) {
  const pal = palette();
  return (
    <At p={p} r={r}>
      <Bx x={[-w / 2, w / 2]} y={[0.45, 0.85]} z={[0, 0.5]} m={pal.walnut} />
      <Bx x={[-w / 2, w / 2]} y={[0.85, 0.9]} z={[0, 0.52]} m={pal.marble} />
      <Soft p={[0, 0.94, 0.25]} s={[0.46, 0.1, 0.34]} m={pal.porcelain} radius={0.04} />
      <Cyl p={[0, 1.02, 0.06]} r={0.012} h={0.24} m={pal.brass} />
      <Bx x={[-w / 2 + 0.1, w / 2 - 0.1]} y={[1.15, 1.95]} z={[0.01, 0.03]} m={pal.mirror} />
      <LedLine x={[-w / 2 + 0.08, w / 2 - 0.08]} y={[1.96, 1.98]} z={[0.0, 0.03]} />
    </At>
  );
}

export function Toilet({ p, r = 0 }: { p: V3; r?: number }) {
  const pal = palette();
  return (
    <At p={p} r={r}>
      <Soft p={[0, 0.2, 0.1]} s={[0.38, 0.4, 0.55]} m={pal.porcelain} radius={0.12} />
      <Soft p={[0, 0.5, -0.17]} s={[0.4, 0.4, 0.16]} m={pal.porcelain} radius={0.05} />
    </At>
  );
}

/** Box de vidro com chuveiro. O vidro corre ao longo de "along" na posição "at". */
export function Shower({ x, z, glass }: { x: Range; z: Range; glass: { along: "x" | "z"; at: number } }) {
  const pal = palette();
  const cx = (x[0] + x[1]) / 2;
  const cz = (z[0] + z[1]) / 2;
  return (
    <group>
      <Bx x={x} y={[0, 0.02]} z={z} m={pal.marble} />
      {glass.along === "x" ? (
        <Bx x={x} y={[0.02, 2.0]} z={[glass.at - 0.005, glass.at + 0.005]} m={pal.glass} cast={false} />
      ) : (
        <Bx x={[glass.at - 0.005, glass.at + 0.005]} y={[0.02, 2.0]} z={z} m={pal.glass} cast={false} />
      )}
      <Cyl p={[cx, 2.15, cz]} r={0.12} h={0.02} m={pal.chrome} />
    </group>
  );
}

/** Luz direcional com sombra e alvo próprio (o alvo precisa estar na cena). */
export function ShadowSun({
  pos,
  target,
  size = 9,
  intensity = 1,
  color = "#ffe6c4",
  map = 2048,
}: {
  pos: V3;
  target: V3;
  size?: number;
  intensity?: number;
  color?: string;
  map?: number;
}) {
  const anchor = useMemo(() => new THREE.Object3D(), []);
  return (
    <>
      <primitive object={anchor} position={target} />
      <directionalLight
        position={pos}
        target={anchor}
        intensity={intensity}
        color={color}
        castShadow
        shadow-mapSize={[map, map]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-camera-left={-size}
        shadow-camera-right={size}
        shadow-camera-top={size}
        shadow-camera-bottom={-size}
        shadow-camera-near={1}
        shadow-camera-far={size * 6}
      />
    </>
  );
}

export function Monitor({ p, r = 0 }: { p: V3; r?: number }) {
  const pal = palette();
  return (
    <At p={p} r={r}>
      <Bx x={[-0.3, 0.3]} y={[0.2, 0.55]} z={[-0.015, 0.015]} m={pal.screen} />
      <Bx x={[-0.02, 0.02]} y={[0, 0.2]} z={[-0.08, -0.04]} m={pal.blackMatte} />
      <Bx x={[-0.1, 0.1]} y={[0, 0.01]} z={[-0.14, 0.02]} m={pal.blackMatte} />
    </At>
  );
}

let dotTexture: THREE.Texture | null = null;

function dot() {
  if (dotTexture) return dotTexture;
  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.45, "rgba(255,255,255,0.9)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 32, 32);
  }
  dotTexture = new THREE.CanvasTexture(canvas);
  return dotTexture;
}

/** Céu de fim de tarde em degradê e luzes da cidade abaixo, para as janelas. */
export function Backdrop({ ground = -60, center = [0, 0, 0] as V3 }: { ground?: number; center?: V3 }) {
  const sky = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        toneMapped: false,
        uniforms: {
          top: { value: new THREE.Color("#0b1533") },
          mid: { value: new THREE.Color("#33477a") },
          low: { value: new THREE.Color("#d58a6a") },
        },
        vertexShader: "varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
        fragmentShader:
          "uniform vec3 top; uniform vec3 mid; uniform vec3 low; varying vec3 vDir; void main(){ float h = vDir.y; vec3 c = mix(low, mid, smoothstep(-0.05, 0.25, h)); c = mix(c, top, smoothstep(0.25, 0.8, h)); if (h < -0.02) c = mix(low * 0.25, vec3(0.02,0.025,0.04), smoothstep(-0.02,-0.3,h)); gl_FragColor = vec4(c, 1.0); }",
      }),
    [],
  );
  const lights = useMemo(() => {
    const count = 2600;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    let seed = 42;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let index = 0; index < count; index += 1) {
      const angle = random() * Math.PI * 2;
      const radius = 60 + Math.pow(random(), 0.6) * 700;
      positions[index * 3] = Math.cos(angle) * radius;
      positions[index * 3 + 1] = ground + random() * 2;
      positions[index * 3 + 2] = Math.sin(angle) * radius;
      const warm = random() > 0.3;
      const tone = new THREE.Color().setHSL(warm ? 0.09 + random() * 0.04 : 0.58, warm ? 0.8 : 0.3, 0.6 + random() * 0.3);
      colors[index * 3] = tone.r * 2;
      colors[index * 3 + 1] = tone.g * 2;
      colors[index * 3 + 2] = tone.b * 2;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geometry;
  }, [ground]);
  return (
    <group position={center}>
      <mesh material={sky} scale={900}>
        <sphereGeometry args={[1, 32, 16]} />
      </mesh>
      <points geometry={lights}>
        <pointsMaterial size={1.1} sizeAttenuation vertexColors toneMapped={false} map={dot()} transparent alphaTest={0.4} depthWrite={false} />
      </points>
      <mesh position={[0, ground - 0.5, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[880, 48]} />
        <meshBasicMaterial color="#05070b" />
      </mesh>
    </group>
  );
}
