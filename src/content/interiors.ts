import type { SceneId } from "../three/scenes/types";

// Textos dos tours 3D. Os "t" acompanham os pontos de câmera em src/three/scenes/*.tsx.

export type TourStep = { t: number; room: string; line: string };

/** Ambiente da planta. area = [x0, z0, x1, z1] em metros da cena 3D. */
export type PlanRoom = { name: string; area: [number, number, number, number] };

export type Interior = {
  scene: SceneId;
  title: string;
  /** Altura da rolagem do tour, em vh. */
  length: number;
  rooms: PlanRoom[];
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
  roomsHint: "Toque num ambiente para ver na planta.",
  wholePlan: "Planta inteira",
};

export const interiors: Interior[] = [
  {
    scene: "entrada", title: "Hall de entrada", length: 380,
    rooms: [
      { name: "Portal", area: [3.6, 13.3, 6.4, 15] },
      { name: "Galeria de arcos", area: [3.2, 3.5, 6.4, 13] },
      { name: "Recepção", area: [6.4, 4.8, 9.7, 6.8] },
      { name: "Sala de espera", area: [0.8, 3.4, 2.6, 7.1] },
    ],
    steps: [
      { t: 0, room: "Portal", line: "As portas de vidro se abrem na chegada." },
      { t: .32, room: "Galeria", line: "Os arcos acompanham o eixo do hall." },
      { t: .66, room: "Recepção", line: "O balcão de pedra tem um tampo de nogueira." },
      { t: .95, room: "Espera", line: "As poltronas ficam junto à luz da janela." },
    ],
  },
  {
    scene: "lazer", title: "Salão de lazer", length: 390,
    rooms: [
      { name: "Piscina", area: [2.4, 2.1, 7.6, 12.9] },
      { name: "Área de repouso", area: [.3, 2.75, 2.1, 7.8] },
      { name: "Galeria junto à água", area: [7.7, 2, 9.8, 12.8] },
    ],
    steps: [
      { t: 0, room: "Entrada", line: "Da porta, a vista atravessa o salão." },
      { t: .32, room: "Piscina", line: "A luz das janelas se reflete na água." },
      { t: .66, room: "Repouso", line: "As poltronas acompanham a borda de pedra." },
      { t: .95, room: "Galeria", line: "Deste lado, os arcos enquadram a piscina inteira." },
    ],
  },
  {
    scene: "apartamento",
    title: "Residência de 3 quartos",
    length: 900,
    intro: { video: "/film/planta3d-apartamento.mp4", poster: "/brand/poster-planta3d-apartamento.jpg", share: 0.16 },
    rooms: [
      { name: "Sala de estar e jantar", area: [8.6, 0, 12.2, 7.6] },
      { name: "Varanda", area: [8.6, -1.9, 12.2, -0.2] },
      { name: "Cozinha com ilha", area: [3.8, 4.2, 9.2, 8.6] },
      { name: "Suíte com banheiro", area: [0, 0, 3.6, 6.8] },
      { name: "Quarto 1", area: [3.6, 0, 6.1, 4.2] },
      { name: "Quarto 2", area: [6.1, 0, 8.6, 4.2] },
      { name: "Banheiro social", area: [2.0, 5.4, 3.8, 7.4] },
    ],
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
    rooms: [
      { name: "Recepção e espera", area: [2.4, 3.4, 6.4, 7.2] },
      { name: "Área de trabalho com oito estações", area: [2.4, 0, 6.4, 3.4] },
      { name: "Sala de reunião para oito pessoas", area: [6.4, 0, 9.6, 3.4] },
      { name: "Sala executiva", area: [6.4, 3.4, 9.6, 7.2] },
      { name: "Copa", area: [0, 0, 2.4, 2.8] },
      { name: "Banheiro", area: [0, 2.8, 2.4, 4.8] },
      { name: "Depósito", area: [0, 4.8, 2.4, 7.2] },
    ],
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
    rooms: [
      { name: "Três vagas", area: [1.5, 0.5, 9.5, 6.2] },
      { name: "Parede de exposição iluminada", area: [1.5, 0, 9.5, 1.4] },
      { name: "Bancada de oficina", area: [0, 1.0, 1.8, 5.2] },
      { name: "Armários", area: [9.6, 0.8, 11, 5.4] },
      { name: "Canto de apoio com poltrona", area: [9.0, 6.2, 11, 7.6] },
      { name: "Nicho de utilidades", area: [0, 6.0, 2.0, 7.6] },
    ],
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
