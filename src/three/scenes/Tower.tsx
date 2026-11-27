import { Environment } from "@react-three/drei";
import { Mobiliario } from "../Mobiliario";
import type { SceneSpec } from "./types";

function Tower() {
  return (
    <group>
      <Environment files="/estudos/visitas/torre/ceu.hdr" background environmentIntensity={0.87} />
      <Mobiliario arquivo="visitas/torre/modelo" />
      <directionalLight position={[-67,112,85]} intensity={1.75} color="#ffe4bd" />
    </group>
  );
}

export const tower: SceneSpec = {
  id: "torre",
  title: "Palais Tower",
  note: "Estudo ilustrativo da fachada e do entorno.",
  Component: Tower,
  exterior: true,
  overview: { pos: [49,33,109], look: [0,41,0] },
  views: [
    { id: "geral", name: "Vista geral", pos: [49,33,109], look: [0,41,0] },
    { id: "rua", name: "Da rua", pos: [9,2.1,34], look: [0,12,7] },
    { id: "arcos", name: "Arcos", pos: [-10,3,23], look: [0,7.4,10.5] },
    { id: "coroamento", name: "Coroamento", pos: [24,89,39], look: [0,77,0] }
  ]
};
