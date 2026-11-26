import type { SceneId } from "../three/scenes/types";

// Textos dos tours 3D. Os "t" acompanham os pontos de câmera em src/three/scenes/*.tsx.

export type TourStep = { t: number; room: string; line: string };

export type Interior = {
  scene: SceneId;
  title: string;
  /** Altura da rolagem do tour, em vh. */
  length: number;
  rooms: string[];
  steps: TourStep[];
  /** Abertura em vídeo (Grok), invertida para terminar no mesmo quadro da maquete 3D. */
  intro?: { video: string; poster: string; share: number };
};

export const interiorsCopy = {
  kicker: "Por dentro",
  title: "As plantas em 3D",
  text: "Role para entrar em cada planta. A câmera sai da vista de cima e percorre os ambientes.",
  note: "Estudo 3D a partir de plantas genéricas. Não há medidas do projeto.",
  plan: "Ver planta e detalhes",
  close: "Fechar",
  roomsTitle: "Ambientes",
};

export const interiors: Interior[] = [
  {
    scene: "apartamento",
    title: "Residência de 3 quartos",
    length: 900,
    intro: { video: "/film/planta3d-apartamento.mp4", poster: "/brand/poster-planta3d-apartamento.jpg", share: 0.16 },
    rooms: ["Sala de estar e jantar", "Varanda", "Cozinha com ilha", "Suíte com banheiro", "Quarto 1", "Quarto 2", "Banheiro social"],
    steps: [
      { t: 0, room: "Planta", line: "Três quartos, uma suíte, sala integrada e varanda." },
      { t: 0.2, room: "Entrada", line: "A porta abre direto para a sala." },
      { t: 0.3, room: "Sala", line: "Estar e jantar no mesmo ambiente, com luz quente." },
      { t: 0.42, room: "Varanda", line: "A varanda abre a sala para a cidade." },
      { t: 0.52, room: "Cozinha", line: "Cozinha aberta, com ilha e bancada em mármore." },
      { t: 0.66, room: "Suíte", line: "O corredor leva aos quartos e à suíte." },
      { t: 0.8, room: "Suíte", line: "A suíte tem banheiro próprio e armário de parede a parede." },
      { t: 0.94, room: "Planta", line: "Veja a planta e a lista dos ambientes." },
    ],
  },
  {
    scene: "escritorio",
    title: "Escritório e sala de reunião",
    length: 520,
    rooms: ["Recepção e espera", "Área de trabalho com oito estações", "Sala de reunião para oito pessoas", "Sala executiva", "Copa", "Banheiro", "Depósito"],
    steps: [
      { t: 0, room: "Planta", line: "Recepção, área de trabalho, sala de reunião e sala executiva." },
      { t: 0.18, room: "Recepção", line: "A recepção em mármore recebe na chegada." },
      { t: 0.5, room: "Trabalho", line: "Oito estações de trabalho em duas bancadas." },
      { t: 0.7, room: "Reunião", line: "A sala de reunião é envidraçada e recebe oito pessoas." },
      { t: 0.92, room: "Planta", line: "Veja a planta e a lista dos ambientes." },
    ],
  },
  {
    scene: "garagem",
    title: "Garagem de três vagas",
    length: 460,
    rooms: ["Três vagas", "Parede de exposição iluminada", "Bancada de oficina", "Armários", "Canto de apoio com poltrona", "Nicho de utilidades"],
    steps: [
      { t: 0, room: "Planta", line: "Três vagas, parede de exposição e bancada de oficina." },
      { t: 0.22, room: "Vagas", line: "Três vagas lado a lado, com luz linear no teto." },
      { t: 0.46, room: "Bancada", line: "A bancada de oficina fica ao lado das vagas." },
      { t: 0.7, room: "Exposição", line: "Uma parede de madeira e luz para a coleção." },
      { t: 0.94, room: "Planta", line: "Veja a planta e a lista dos ambientes." },
    ],
  },
];

export function stepAt(steps: TourStep[], progress: number) {
  let current = steps[0];
  for (const step of steps) if (progress >= step.t) current = step;
  return current;
}
