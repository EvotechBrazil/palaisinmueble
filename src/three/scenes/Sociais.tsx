import { Environment } from "@react-three/drei";
import { Mobiliario } from "../Mobiliario";
import { ShadowSun } from "../kit";
import type { SceneSpec, View } from "./types";

function Espaco({ modelo }: { modelo: string }) {
  return (
    <>
      <Mobiliario arquivo={modelo} portasAutomaticas />
      <Environment files="/estudos/residencia/horizonte.hdr" background="only" backgroundIntensity={0.65} />
      <hemisphereLight args={["#ffe6c5", "#837764", 1.1]} />
      <ShadowSun pos={[-9, 11, 6]} target={[5, 1, 8]} size={12} intensity={2.2} map={1024} />
      {[2.5, 7.5, 12.5].map((z) => <pointLight key={z} position={[5, 5.8, z]} intensity={30} distance={14} color="#ffe0b2" />)}
    </>
  );
}
const hallViews: View[] = [
  { id: "portal", name: "Portal", pos: [5, 1.62, 16.8], look: [5, 1.8, 9.1] },
  { id: "galeria", name: "Galeria de arcos", pos: [4.3, 1.59, 11.8], look: [5, 2.7, 3] },
  { id: "recepcao", name: "Recepção", pos: [5.9, 1.56, 8.0], look: [8.04, 1.05, 5.76] },
  { id: "espera", name: "Sala de espera", pos: [3.8, 1.56, 5.9], look: [1.57, .83, 4.65] },
];
const leisureViews: View[] = [
  { id: "entrada", name: "Entrada", pos: [5, 1.62, 16.8], look: [5, 1.47, 6.7] },
  { id: "piscina", name: "Piscina", pos: [2.05, 1.56, 13.65], look: [5.62, 1.62, 5.4] },
  { id: "repouso", name: "Repouso", pos: [1.98, 1.48, 8.72], look: [1.13, .77, 6.68] },
  { id: "galeria", name: "Galeria", pos: [2.02, 1.58, 2.09], look: [6.4, 2.0, 10.3] },
];
const overview: SceneSpec["overview"] = { pos: [17, 24, 25], look: [5, 1.9, 7.5] };
const plan: SceneSpec["plan"] = { center: [5, 7.5], size: [10.7, 15.7] };

export const entrance: SceneSpec = {
  id: "entrada", title: "Hall de entrada", note: "Estudo conceitual do hall.", Component: () => <Espaco modelo="entrada-arquitetura" />,
  overview, plan, views: [{ id: "geral", name: "Vista geral", ...overview }, ...hallViews],
  tour: [{ t: 0, ...hallViews[0] }, { t: .32, ...hallViews[1] }, { t: .66, ...hallViews[2] }, { t: 1, ...hallViews[3] }],
};

export const leisure: SceneSpec = {
  id: "lazer", title: "Salão de lazer", note: "Estudo conceitual da piscina e do espaço de repouso.", Component: () => <Espaco modelo="lazer-arquitetura" />,
  overview, plan, views: [{ id: "geral", name: "Vista geral", ...overview }, ...leisureViews],
  tour: [
    { t: 0, ...leisureViews[0] },
    { t: .13, pos: [5, 1.6, 13.86], look: [2.08, 1.40, 13.72] },
    { t: .32, ...leisureViews[1] },
    { t: .66, ...leisureViews[2] },
    { t: 1, ...leisureViews[3] },
  ],
};
