import ambientes from './ambientes.json';
import { montarPagina } from '../residencia/galeria.js';

const params = new URLSearchParams(location.search);
const id = params.get('ambiente');
if (!Object.hasOwn(ambientes, id)) {
  location.replace('/#plantas');
} else {
  const room = ambientes[id];
  const prefix = '/estudos/visitas/' + id;
  const exterior = Boolean(room.exterior);
  const home = '/?ambiente=' + id + '#plantas';
  document.title = room.title + ' · Palais Tower';
  document.querySelector('h1').textContent = room.title;
  document.querySelector('#distribuicao').textContent = room.distribution;
  for (const back of document.querySelectorAll('a[href="/#plantas"]')) back.href = home;
  if (exterior) {
    document.querySelector('.top p').textContent = 'Estudo ilustrativo da fachada e do entorno.';
    document.querySelector('#map').textContent = 'Elevação interativa';
    document.querySelector('#cut').textContent = 'Perspectiva do modelo';
    document.querySelector('summary').textContent = 'Sobre a fachada';
    document.querySelector('#stage').setAttribute('aria-label','Girar em torno da torre. Use as setas do teclado.');
    document.querySelector('.help').textContent = 'Arraste ou use as setas para girar em torno da torre. Role ou use a barra para mudar o ponto de vista.';
  }
  if (id === 'garagem') document.querySelector('#creditos').hidden = false;
  const [width, depth] = room.bounds;
  const span = Math.max(width, depth) * 1.12;
  const stops = room.stops.map(([key, name, description, camera], index) => {
    if (room.pins) return [key, name, description, ...room.pins[index]];
    const position = room.planPoints?.[key] ?? camera;
    return [
      key, name, description,
      50 + 100 * (position[0] - width / 2) / span,
      50 + 100 * (-position[1] - depth / 2) / span
    ];
  });
  const nodes = room.stops.map((s, i) => [i, s[3], s[4]]).concat(room.waypoints).sort((a, b) => a[0] - b[0]);
  const garage = id === 'garagem';
  const sky = exterior ? prefix + '/ceu.hdr' : garage ? prefix + '/reflexos.hdr' : '/estudos/residencia/entorno.hdr';
  const data = {
    ...Object.fromEntries(stops.map(([key]) => [key, prefix + '/' + key + '.jpg'])),
    planta: prefix + '/planta.jpg', corte: prefix + (exterior ? '/geral.jpg' : '/corte.jpg'), concept: room.reference,
    model: prefix + '/modelo.glb', exterior, garage, sky,
    contactShadow: garage ? prefix + '/sombra.webp' : undefined,
    horizon: exterior || garage ? sky : '/estudos/residencia/horizonte.hdr',
    reflexo: exterior || garage ? sky : '/estudos/residencia/reflexo-cozinha.hdr',
    nodes, lenses: room.stops.map(s => s[5]), lights: room.lights, lightHeight: room.lightHeight, door: room.door,
    center: [width / 2, 0, depth / 2], label: room.title
  };
  const requested = stops.findIndex(([key]) => key === params.get('ponto'));
  montarPagina(data, stops, { initial: requested >= 0 ? requested : room.initial ?? 0, planView: exterior ? 'concept' : 'cut' });
}
