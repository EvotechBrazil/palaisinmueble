import type { SceneId } from "../three/scenes/types";

type Vista = { nome: string; imagem: string; descricao: string; video?: string };
type Ambiente = { nome: string; titulo: string; descricao: string; cena: SceneId; vistas: Vista[] };

export const visitas: Ambiente[] = [
  {
    nome: "Residência", titulo: "Residência de três quartos", cena: "apartamento",
    descricao: "A ilha da cozinha se abre para a mesa de jantar. Do estar, a visita segue até a varanda.",
    vistas: [
      { nome: "Acabamento", imagem: "/estudos/residencia/referencia-cozinha.webp", descricao: "Referência de acabamento da cozinha com ilha." },
      { nome: "Planta mobiliada", imagem: "/estudos/residencia/perspectiva-residencial.webp", descricao: "Perspectiva da planta mobiliada de três quartos." },
      { nome: "Suíte", imagem: "/estudos/residencia/suite.jpg", descricao: "Vista interna da suíte no modelo navegável." },
      { nome: "Filme", imagem: "/brand/poster-residencia.jpg", video: "/film/residencia.mp4", descricao: "Percurso pela residência." },
    ],
  },
  {
    nome: "Escritório", titulo: "Escritório e sala de reunião", cena: "escritorio",
    descricao: "O balcão de pedra marca a recepção. A divisória de vidro deixa à vista a mesa de oito lugares.",
    vistas: [
      { nome: "Acabamento", imagem: "/brand/poster-reuniao-e1.jpg", descricao: "Estudo de acabamento do escritório ao anoitecer." },
      { nome: "Reunião", imagem: "/estudos/visitas/escritorio/reuniao.jpg", descricao: "Oito assentos e pendente sobre a mesa da sala de reunião." },
      { nome: "Computadores", imagem: "/estudos/visitas/escritorio/trabalho.jpg", descricao: "Os monitores das estações de trabalho exibem a maçã da Apple." },
      { nome: "Pranchetas", imagem: "/estudos/visitas/escritorio/mesa.jpg", descricao: "Detalhe do desenho de arquitetura e da presilha sobre a mesa de reunião." },
      { nome: "Recepção", imagem: "/estudos/visitas/escritorio/recepcao.jpg", descricao: "Balcão da recepção e poltronas de espera." },
      { nome: "Filme", imagem: "/brand/poster-reuniao-e1.jpg", video: "/film/reuniao-e1.mp4", descricao: "Percurso pelo escritório." },
      { nome: "Planta", imagem: "/estudos/visitas/escritorio/planta.jpg", descricao: "Planta em corte do escritório com sala executiva, estações, copa e recepção." },
    ],
  },
  {
    nome: "Garagem", titulo: "Garagem de três vagas", cena: "garagem",
    descricao: "As vagas se alinham diante da parede de exposição. A bancada de oficina ocupa a lateral.",
    vistas: [
      { nome: "Acabamento", imagem: "/brand/poster-garagem-g1.jpg", descricao: "Estudo de acabamento da garagem com iluminação linear." },
      { nome: "Vagas", imagem: "/estudos/visitas/garagem/vagas.jpg", descricao: "Vista frontal da Ferrari à esquerda, do Range Rover Sport ao centro e do Porsche à direita." },
      { nome: "Oficina", imagem: "/estudos/visitas/garagem/oficina.jpg", descricao: "Bancada de madeira e painel de ferramentas junto às vagas." },
      { nome: "Quadro", imagem: "/estudos/visitas/garagem/gravura.jpg", descricao: "Gravura automotiva emoldurada no canto de apoio." },
      { nome: "Filme", imagem: "/brand/poster-garagem-g1.jpg", video: "/film/garagem-g1.mp4", descricao: "Percurso pela garagem." },
      { nome: "Planta", imagem: "/estudos/visitas/garagem/planta.jpg", descricao: "Vista superior da garagem, com oficina e espaço de apoio." },
    ],
  },
  {
    nome: "Entrada", titulo: "Hall de entrada", cena: "entrada",
    descricao: "A visita começa sob os arcos da fachada e continua pelo hall.",
    vistas: [
      { nome: "Acabamento", imagem: "/brand/estudio-terreo.jpg", descricao: "Estudo de arquitetura do hall de entrada." },
      { nome: "Recepção", imagem: "/estudos/visitas/entrada/recepcao.jpg", descricao: "O balcão de pedra sob os arcos do hall." },
      { nome: "Galeria", imagem: "/estudos/visitas/entrada/galeria.jpg", descricao: "Vista interna do modelo pelos arcos de entrada." },
      { nome: "Planta", imagem: "/estudos/visitas/entrada/planta.jpg", descricao: "Entrada, recepção e assentos vistos em corte." },
      { nome: "Filme", imagem: "/brand/poster-entrada.jpg", video: "/film/entrada2.mp4", descricao: "Percurso filmado pelo hall de entrada." },
    ],
  },
  {
    nome: "Lazer", titulo: "Salão de lazer", cena: "lazer",
    descricao: "Os arcos acompanham a piscina. Pela lateral, o percurso chega às poltronas de repouso.",
    vistas: [
      { nome: "Acabamento", imagem: "/brand/estudio-lazer.jpg", descricao: "Estudo de arquitetura do salão de lazer." },
      { nome: "Piscina", imagem: "/estudos/visitas/lazer/piscina.jpg", descricao: "Vista da piscina a partir da praia de pedra." },
      { nome: "Repouso", imagem: "/estudos/visitas/lazer/repouso.jpg", descricao: "Espelho de água e cadeiras junto à galeria." },
      { nome: "Planta", imagem: "/estudos/visitas/lazer/planta.jpg", descricao: "Distribuição da piscina e da circulação lateral." },
      { nome: "Filme", imagem: "/brand/poster-lazer.jpg", video: "/film/lazer2.mp4", descricao: "Percurso filmado pelo salão de lazer." },
    ],
  },
  {
    nome: "Torre", titulo: "Exterior da Palais Tower", cena: "torre",
    descricao: "Da calçada, os três arcos abrem a vista do lobby. As sacadas contornam a torre até o coroamento.",
    vistas: [
      { nome: "Acabamento", imagem: "/brand/poster-fachada.jpg", descricao: "Fachada de referência do empreendimento." },
      { nome: "Arcos", imagem: "/estudos/visitas/torre/arcos.jpg", descricao: "Arcadas em pedra e entrada envidraçada da torre." },
      { nome: "Coroamento", imagem: "/estudos/visitas/torre/coroamento.jpg", descricao: "Detalhe do coroamento e das sacadas superiores." },
      { nome: "Filme", imagem: "/brand/poster-fachada.jpg", video: "/film/fachada2.mp4", descricao: "Percurso pelo exterior da torre." },
    ]
  },
];

export function enderecoDaVisita(cena: SceneId) {
  return cena === "apartamento" ? "/residencia/" : `/visita/?ambiente=${cena}`;
}
