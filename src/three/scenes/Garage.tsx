import { Mobiliario } from "../Mobiliario";
import type { SceneSpec } from "./types";

function Garage() {
  return <Mobiliario arquivo="visitas/garagem/modelo" />;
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
    { t: .12, pos: [5.4, 1.65, 10.1], look: [5.5, 1.01, 2.73] },
    { t: .22, pos: [4.05, 1.45, 8.44], look: [5.92, .99, 2.73] },
    { t: .32, pos: [3.40, 1.57, 6.8], look: [1.10, 1.12, 3.62] },
    { t: .46, pos: [1.73, 1.48, 5.65], look: [.28, 1.46, 3.03] },
    { t: .56, pos: [2.48, 1.55, 6.17], look: [5.5, 1.46, .3] },
    { t: .70, pos: [5.5, 1.62, 6.68], look: [5.5, 1.55, .23] },
    { t: .84, pos: [5.5, 1.68, 9.17], look: [5.5, .95, 3.4] },
    { t: 1, pos: [14.5, 13.5, 15.5], look: [5.5, 0, 3.4] },
  ],
  views: [
    { id: "geral", name: "Vista geral", pos: [14.5, 13.5, 15.5], look: [5.5, 0, 3.4] },
    { id: "entrada", name: "Entrada", pos: [5.5, 1.6, 9.2], look: [5.5, 0.9, 2.5] },
    { id: "exposicao", name: "Parede de exposição", pos: [5.5, 1.55, 6.6], look: [5.5, 1.45, 0] },
    { id: "bancada", name: "Bancada", pos: [2.3, 1.55, 6.0], look: [0.3, 1.1, 3.0] },
    { id: "carros", name: "Carros", pos: [6.9, 1.75, 7.3], look: [2.6, 0.6, 2.2] },
  ],
};
