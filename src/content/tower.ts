import type { SceneId } from "../three/scenes/types";

export type FloorId =
  | "coroa"
  | "residencia"
  | "lazer"
  | "reunioes"
  | "garagem"
  | "terreo"
  | "ponte";

export type FloorTone = "wind" | "room" | "water" | "hush" | "dry" | "lobby";

export type Floor = {
  id: FloorId;
  name: string;
  from: number;
  to: number;
  text: string;
  image: string;
  imageAlt: string;
  study: boolean;
  tone: FloorTone;
  video?: string;
  /** Cena 3D que o botão "Explorar em 3D" abre neste ambiente. */
  scene?: SceneId;
};

export const brand = {
  name: "Palais Tower",
  markAlt: "Palais. Inmueble Deluxxu.",
  place: "Ciudad del Este",
  country: "Paraguai",
  logo: "/brand/logo.jpg",
  facade: "/brand/fachada-shaft.jpg",
  facadeAlt:
    "Estudo da fachada da Palais Tower ao anoitecer, com arcos no térreo e luz quente no coroamento.",
  map: "/brand/mapa.jpg",
  mapAlt:
    "Mapa do terreno indicado para a Palais, junto ao Lago da República, à Ponte da Amizade e ao Shopping China.",
};

export const floors: Floor[] = [
  {
    id: "coroa",
    name: "Torre",
    from: 0,
    to: 0.14,
    tone: "wind",
    scene: "torre",
    study: true,
    video: "/film/fachada2.mp4",
    image: "/brand/poster-fachada.jpg",
    imageAlt: "Fachada da Palais Tower.",
    text: "A torre.",
  },
  {
    id: "terreo",
    name: "Entrada",
    from: 0.14,
    to: 0.28,
    tone: "lobby",
    study: true,
    video: "/film/entrada2.mp4",
    image: "/brand/poster-entrada.jpg",
    imageAlt: "Hall de entrada da Palais Tower.",
    text: "O hall de entrada.",
  },
  {
    id: "residencia",
    name: "Residências",
    from: 0.28,
    to: 0.52,
    tone: "room",
    study: true,
    scene: "apartamento",
    video: "/film/residencia.mp4",
    image: "/brand/poster-residencia.jpg",
    imageAlt: "Sala e jantar da residência de 3 quartos, com a varanda ao fundo.",
    text: "A sala, a varanda e a suíte.",
  },
  {
    id: "lazer",
    name: "Lazer",
    from: 0.52,
    to: 0.67,
    tone: "water",
    study: true,
    video: "/film/lazer2.mp4",
    image: "/brand/poster-lazer.jpg",
    imageAlt: "Salão de lazer.",
    text: "O lazer.",
  },
  {
    id: "reunioes",
    name: "Reuniões",
    from: 0.67,
    to: 0.84,
    tone: "hush",
    study: true,
    scene: "escritorio",
    video: "/film/reuniao-e1.mp4",
    image: "/brand/poster-reuniao-e1.jpg",
    imageAlt: "Recepção do escritório e sala de reuniões envidraçada.",
    text: "A sala de reuniões.",
  },
  {
    id: "garagem",
    name: "Garagem",
    from: 0.84,
    to: 1,
    tone: "dry",
    study: true,
    scene: "garagem",
    video: "/film/garagem-g1.mp4",
    image: "/brand/poster-garagem-g1.jpg",
    imageAlt: "Garagem com três carros e parede de exposição iluminada.",
    text: "A garagem.",
  },
];

export const places = [
  {
    name: "Lago da República",
    note: "O mapa entregue coloca o terreno junto ao lago.",
  },
  {
    name: "Ponte da Amizade",
    note: "A ponte aparece ao norte do terreno, no mesmo mapa.",
  },
  {
    name: "Shopping China",
    note: "O shopping aparece ao lado do terreno, no mesmo mapa.",
  },
];

export const requestCopy = {
  title: "Pedir a apresentação",
  text: "Deixe nome e contato. O pedido fica registrado nesta máquina, até existir um canal oficial.",
  nome: "Nome",
  contato: "E-mail ou telefone",
  mensagem: "Mensagem",
  submit: "Enviar pedido",
  pending: "Enviando…",
  success: "Pedido registrado.",
  error: "Não foi possível registrar agora.",
};

export function floorAt(progress: number): Floor {
  const value = Math.min(1, Math.max(0, progress));
  return (
    floors.find((floor) => value >= floor.from && value < floor.to) ??
    floors[floors.length - 1]
  );
}
