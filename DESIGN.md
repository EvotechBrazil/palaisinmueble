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

Títulos: Bodoni Moda, até 6rem, tracking -0.03em.
Texto: Hanken Grotesk.

## Troca do desenho

As vistas ficam em `public/brand/`. Os caminhos ficam em `src/content/tower.ts`.
Quando o desenho final chegar, substitua o arquivo e, se quiser, apague a legenda de estudo no dado daquele pavimento (`study: false`).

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
O arquivo `fachada.jpg` guarda a referência original.

## As plantas em 3D

Depois da descida da torre, a parte "As plantas em 3D" tem três tours comandados pelo scroll: residência de 3 quartos, escritório e garagem.

- Cada tour começa na maquete vista de cima, em perspectiva. A câmera entra pela porta e percorre os ambientes sem atravessar paredes. A curva de suavização faz a câmera desacelerar em cada ambiente.
- Uma frase por ambiente aparece embaixo. À esquerda, a lista dos ambientes marca onde a pessoa está. Embaixo, uma linha mostra o progresso.
- O tour da residência abre com `public/film/planta3d-apartamento.mp4`: os 7 primeiros segundos do vídeo do Grok (`images/planta3d-apartamento-revisar.mp4`), invertidos. Invertido, o vídeo termina no mesmo quadro da maquete 3D e se dissolve nela. Depois do 7º segundo, o vídeo do Grok deforma a cozinha, por isso esse trecho não entra.
- Os vídeos do Grok da garagem e do escritório não entram no site. O do escritório muda a planta a partir de 3 s. O da garagem mostra carros com cara de marca conhecida e letras no capô.
- "Ver planta e detalhes" abre a planta vista de cima, gerada da própria cena 3D, e a lista dos ambientes. A planta não mostra medidas.
- Os pontos de câmera ficam em `tour` em cada arquivo de `src/three/scenes/`. As frases e os "t" de cada ambiente ficam em `src/content/interiors.ts`. Os dois precisam andar juntos.
- O 3D de cada tour só é montado perto da tela e é desmontado longe dela.
- Sem WebGL ou com movimento reduzido, a parte não aparece.
- As imagens da maquete para o Grok ficam em `images/referencias-3d/`. Os prompts ficam em `docs/prompts-grok-imagine.md`.

## Explorar em 3D

Os ambientes Torre, Residências, Reuniões e Garagem têm o botão "Explorar em 3D".
Ele abre uma cena 3D em tempo real (Three.js, React Three Fiber), carregada só no clique.

- As cenas ficam em `src/three/scenes/`. Cada uma declara os pontos de vista (`views`).
- Os materiais e as texturas são gerados em código, em `src/three/materials.ts`. A cena não baixa nenhuma imagem.
- A torre tem 22 andares, contados na fachada de estudo. Os interiores seguem as plantas genéricas de 26/11. Nenhuma medida vem de projeto.
- Em desenvolvimento, `/?still=apartamento:sala` mostra uma vista sem interface. Serve para gerar a imagem de partida de um vídeo no Grok.
- Sem WebGL, o botão não aparece. A página continua com os vídeos.

## Som

O som começa mudo. O botão Som liga um ambiente que muda com a altura. Não há arquivo de áudio.

## Pedido

O formulário envia `POST /api/apresentacao`. O servidor grava uma linha em `server/data/apresentacoes.jsonl` e devolve só o identificador.
