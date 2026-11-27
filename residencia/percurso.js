import { montarPagina } from './galeria.js';
const data = JSON.parse(document.querySelector('#materials').textContent);
const stops = [
 ['entrada','Entrada','O vão de entrada revela o eixo social. A passagem para a ala íntima fica à esquerda.',8,.5],
 ['cozinha','Cozinha','A ilha aproxima quem cozinha de quem se senta à bancada. O refrigerador fica na ponta da marcenaria.',10.8,2.4],
 ['jantar','Jantar','Seis cadeiras em torno da mesa de carvalho. Os três pendentes marcam a transição entre a cozinha e o estar.',9.65,4.97],
 ['suite','Suíte','A porta recolhida dá acesso ao quarto. O banheiro privativo fica ao lado da cabeceira.',3.12,8.6],
 ['estar','Estar','O sofá de couro acompanha a parede ripada. O caminho até a varanda passa ao lado do tapete.',10.1,7.72],
 ['varanda','Varanda','Duas cadeiras junto ao guarda-corpo encerram o percurso. A luz da varanda alcança a sala.',10.55,10.83]
];
const pins = stops.map(([key, title, text, x, y]) => [key, title, text, (x+.75)/14.5*100, (12.028-y)/12.496*100]);
montarPagina(data, pins, { initial: 1, planView: 'concept' });
