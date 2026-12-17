# Palais Tower

Noite quente. Ouro e prata. A página desce a torre.

## Cor

Os valores são componentes HSL, usados como `hsl(var(--nome))`.

| Nome | Valor | Uso |
| --- | --- | --- |
| `--night` | 30 12% 5% | Fundo |
| `--raise` | 32 12% 9% | Superfície acima do fundo |
| `--gold` | 39 46% 57% | Ação, ambiente ativo, linha de progresso |
| `--gold-deep` | 36 42% 34% | Barra de rolagem |
| `--silver` | 220 14% 82% | Texto principal |
| `--stone` | 36 16% 74% | Texto secundário |
| `--ink` | 30 22% 8% | Texto sobre o ouro |
| `--line` | 36 10% 22% | Fio dos campos |
| `--fault` | 12 42% 72% | Erro do formulário |

## Tipo

A página principal e as visitas usam Montserrat variável, hospedada no site. O título de abertura usa Bold (700). Os títulos de seção usam SemiBold (600), com espaçamento de −0,02 em. Subtítulos, menus, botões e rótulos usam Medium (500), com SemiBold para a seleção ativa. Parágrafos e campos usam Regular (400).

## Troca do desenho

As vistas ficam em `public/brand/`. Os caminhos ficam em `src/content/tower.ts`.
Quando o desenho final chegar, substitua o arquivo e, se quiser, apague a legenda de estudo no dado daquele pavimento (`study: false`).

No computador, a abertura mostra primeiro o pôster da fachada. A rolagem nativa carrega os filmes do capítulo visível e da transição seguinte. No celular, a capa seleciona uma imagem de 480 ou 800 pixels conforme a tela.

Cada ambiente do scroll comanda um vídeo em `public/film/`. Os caminhos ficam em `src/content/tower.ts`.

| Ambiente | Vídeo | Origem |
| --- | --- | --- |
| Torre | `fachada2.mp4` | Grok, 10/11/2026 |
| Entrada | `entrada2.mp4` | Grok, 10/11/2026 |
| Residências | `residencia.mp4` | Grok, 26/11/2026: `images/residencia-r1.mp4` e `residencia-r2.mp4` unidos com fusão de 0,5 s |
| Lazer | `lazer2.mp4` | Grok, 10/11/2026 |
| Reuniões | `reuniao-e1.mp4` | Grok, 26/11/2026: `images/reuniao-e1.mp4` |
| Garagem | `garagem-g1.mp4` | Grok, 26/11/2026: `images/garagem-g1.mp4` |

Os prompts dos vídeos de 26/11 ficam em `docs/prompts-grok-imagine.md`.

Para trocar um vídeo, gere a versão do site a partir do original em `images/`, com um quadro-chave a cada 8 quadros, para o scroll não travar:

```sh
heavy ffmpeg -i images/ORIGINAL.mp4 -c:v libx264 -preset slow -crf 21 -pix_fmt yuv420p \
  -g 8 -keyint_min 8 -sc_threshold 0 -movflags +faststart -an public/film/NOVO.mp4
```

O poster de cada vídeo é o primeiro quadro, em `public/brand/poster-*.jpg`.

A fachada parada, usada quando o movimento está reduzido, usa `fachada-shaft.jpg`.
O pôster `poster-fachada.jpg` mostra o nome PALAIS TOWER nos dois letreiros e serve de referência para a visita.

## As plantas em 3D

A galeria em `/#plantas` reúne residência, escritório, garagem, entrada, lazer e torre. Na foto ampliada, o visitante usa os botões laterais, as setas do teclado ou um gesto horizontal no celular para percorrer as fotos do ambiente. Os títulos, as legendas, as vistas e os filmes ficam em `src/content/visitas.ts`. As imagens continuam disponíveis em navegadores com movimento reduzido ou sem WebGL.

A residência aprovada abre em `/residencia/`. A página alterna entre a perspectiva de acabamento, o corte do modelo e a planta interativa. Os seis pontos ligam entrada, cozinha, jantar, suíte, estar e varanda. A visita baixa o modelo GLB e a iluminação HDR quando o visitante escolhe percorrer o imóvel. O original editável está na pasta vizinha `Palais - estudo residencial/modelo/Residência.blend`.

O hall, o lazer, o escritório e a garagem abrem páginas próprias em `/visita/?ambiente=entrada|lazer|escritorio|garagem`. Cada página usa o mesmo componente de visita da residência. A planta seleciona uma perspectiva. Dentro do modelo, a rolagem percorre as paradas e o arraste gira a câmera, inclusive para o teto. As posições e as lentes das câmeras ficam em `visita/ambientes.json`. Os originais editáveis ficam em `images/estudos-blender/visitas/` e os modelos e perspectivas publicados em `public/estudos/visitas/`. Os filmes da entrada e do lazer também ficam disponíveis com controles de reprodução.

A orientação de percurso veio do acervo local `mestres-ai`, no projeto `imob IA` do SSD. As principais referências foram o guia Site de 10K e o prompt de site 3D do guia Site de 30K. A perspectiva de acabamento é identificada separadamente das vistas geradas do modelo.

As poltronas, as ferramentas de oficina, as plantas, os materiais e os mapas de iluminação usam recursos CC0 da [Poly Haven](https://polyhaven.com/license). A iluminação exterior usa o céu [Kloppenheim 06 (Pure Sky)](https://polyhaven.com/a/kloppenheim_06_puresky). Na garagem, os reflexos vêm de uma captura panorâmica do próprio modelo Blender. A garagem reúne a Ferrari 458 Italia de vicent091036, o Range Rover Sport 2018 de diw3d e o Porsche 911 Carrera 4S de Lionsharp Studios. Os créditos e as condições da adaptação ficam na própria visita.

## Explorar em 3D

O filme de abertura mantém os seis capítulos e a navegação direta entre eles. Torre abre a visita exterior em `/visita/?ambiente=torre`. A elevação seleciona as vistas da rua, dos arcos e do coroamento. O arraste gira em torno do modelo Blender da fachada. Entrada, Lazer, Reuniões, Garagem e Residências abrem a página do ambiente selecionado. As vistas e proporções são ilustrativas.

## Som

O botão Música toca ou pausa “Luz na varanda”, bossa nova instrumental original para violões de náilon, contrabaixo e piano elétrico. A faixa começa em silêncio e só carrega quando o visitante pede. A partitura editável fica em `audio/palais-bossa.mid`; a gravação do site fica em `public/audio/luz-na-varanda.mp3`.

## Pedido

O formulário envia `POST /api/apresentacao`. Na Vercel, cada pedido fica em `apresentacoes/` no armazenamento privado `palais-pedidos`. No Mac, o servidor grava em `server/data/apresentacoes.jsonl`. O formulário recebe o protocolo e a data após a gravação.

## Um dia na torre

Na abertura, a rolagem percorre o exterior do amanhecer ao anoitecer e continua no filme do hall. O botão **Ver um dia na torre** reproduz o mesmo percurso no computador ou no celular. Ao término da reprodução, abre a visita existente da entrada. O visitante também pode pausar, fechar ou entrar diretamente no hall.

O filme atual usa a órbita original aprovada em `images/fachada.mp4`, na resolução nativa de 1248 × 1664. A capa do computador e o pôster vêm do primeiro quadro do próprio filme. A rolagem troca a imagem pelo vídeo no mesmo enquadramento. Os 20 segundos usam 24 quadros por segundo. Durante os primeiros cinco segundos a câmera fica fixa enquanto a luz aumenta. Em seguida a câmera percorre a fachada e termina no arco central.

A luz é ilustrativa. O tratamento anima a direção, a intensidade e a cor da luz no material de origem. O céu e as superfícies claras recebem mais luz ao meio-dia. As luminárias ganham destaque à medida que o ambiente escurece. A posição real do sol dependerá da orientação e da data de referência do terreno.

O comando `heavy python3 scripts/grade-tower-day.py /Volumes/Dados/tmp/palais-dia-master.mp4` recria a matriz com NumPy e FFmpeg. Para conferir os quatro horários, passe o caminho de um JPEG e acrescente `--proof`. Em seguida, `heavy sh scripts/encode-tower-day.sh /Volumes/Dados/tmp/palais-dia-master.mp4` gera o MP4 principal, a edição de 720 × 960 para celular e o pôster WebP. O navegador carrega a edição correspondente à tela quando o visitante rola a apresentação no computador ou escolhe reproduzir o filme. O estudo anterior do modelo Blender permanece em `scripts/render-tower-day.py`.
