# Prompts para o Grok Imagine — ambientes da Palais Tower

Data: 26/11/2026.

Este arquivo guarda os prompts para gerar, no Grok Imagine, os vídeos dos ambientes que a página mostra no scroll.
As plantas usadas são genéricas e foram geradas por IA. Os vídeos são estudo de apresentação, como o resto da página.

Os prompts estão em inglês. Os modelos de vídeo costumam seguir melhor câmera e luz descritas em inglês.
Cada prompt cabe inteiro na caixa do Grok. O estilo comum já está dentro de cada um.

## O que muda e o que fica

| Ambiente na página | Vídeo | Planta de referência |
| --- | --- | --- |
| Torre | Fica o atual (`fachada2.mp4`) | — |
| Entrada | Fica o atual (`entrada2.mp4`) | — |
| Residências | **Novo**: clipes R1 e R2 | `Infográfico de Plantas de Apartamentos-2.png`, apartamento de 3 quartos (82 m²) |
| Lazer | Fica o atual (`lazer2.mp4`) | — |
| Reuniões | **Novo**: clipe E1 | `Imagem do ChatGPT … 17_36_55-1.png` (escritório de alto padrão) |
| Garagem | **Novo**: clipe G1 | `Imagem do ChatGPT … 17_36_55-2.png` (garagem de alto padrão) |

## Como gerar cada clipe

1. **Imagem de partida.** No Grok Imagine, anexe a planta da tabela e cole o "Prompt de imagem" do clipe. Gere algumas opções e escolha a que respeita melhor a planta e a luz.
2. **Vídeo.** Anexe a imagem escolhida e cole o "Prompt de vídeo". Use formato 16:9 e a maior duração disponível (os vídeos atuais têm 15 s).
3. **Continuidade.** Quando um clipe continua o anterior (R2 depois de R1), a imagem de partida é o **último quadro** do clipe anterior. Eu extraio esse quadro com o ffmpeg.
4. **Entrega.** Salve os vídeos em `images/` com os nomes da tabela abaixo. Eu preparo as versões do site em `public/film/` (1280×720, um quadro-chave a cada 8 quadros, para o scroll não travar).

| Clipe | Nome do arquivo |
| --- | --- |
| R1 | `images/residencia-r1.mp4` |
| R2 | `images/residencia-r2.mp4` |
| E1 | `images/reuniao-e1.mp4` |
| G1 | `images/garagem-g1.mp4` |

## Como conferir um clipe antes de entregar

Descarte o clipe e gere de novo se ele tiver:

- corte de cena, salto de câmera ou zoom brusco;
- parede, porta ou móvel que muda de forma ou some;
- câmera que atravessa parede, vidro ou móvel;
- pessoas, texto, letreiro, logotipo ou marca de carro;
- cômodo que não existe na planta (piscina, escada, mezanino);
- luz que muda de repente no meio do clipe.

---

## R1 — Residências: da entrada até a varanda

Planta: apartamento de 3 quartos do infográfico. A sala de estar e o jantar formam um ambiente só, com a cozinha aberta ao fundo e porta de vidro para a varanda.

**Prompt de imagem**

```text
Photorealistic architectural interior photograph, eye level 1.6 m, of the open living and dining room of a luxury 3-bedroom apartment on a high floor of a residential tower, following the layout of the attached floor plan (room 1, "Estar/Jantar"): a long cream linen sofa against the side wall with sage green cushions, a round walnut coffee table on a large beige rug, a walnut dining table for six with cream upholstered chairs, the open kitchen counter in the background, and floor-to-ceiling glass sliding doors leading to the balcony (room 8). Wide-plank light oak floor, warm white walls, travertine and brushed brass details, thin gold LED cove line in the ceiling, warm 2700K lamps. Outside the glass: blue-hour dusk sky over Ciudad del Este, distant city lights and a dark lake. Quiet, elegant, lived-in but tidy. Camera at the apartment entrance looking toward the balcony. No people, no text, no logos, no watermark.
```

**Prompt de vídeo**

```text
Single continuous shot, no cuts. Smooth gimbal dolly forward at eye level (1.6 m), slow and steady, starting at the apartment entrance and gliding through the living and dining room toward the floor-to-ceiling glass doors of the balcony. The camera passes beside the dining table, keeps the sofa and coffee table in frame, then slows down and stops just inside the glass doors, framing the blue-hour city skyline and the lake beyond the glass balcony railing. Architecture stays perfectly rigid: walls, doors and furniture never change shape. Camera never passes through walls, glass or furniture. Constant warm interior lighting, gentle gold LED glow, subtle reflections on the glass. Photorealistic, cinematic, 24 fps, 16:9. No people, no text, no logos, no watermark.
```

## R2 — Residências: da varanda até a suíte

Imagem de partida: o **último quadro do R1**. A câmera vira para dentro e segue pelo corredor até a suíte (quarto 2 da planta), com cama de casal, criados-mudos e armário.

**Prompt de vídeo**

```text
Single continuous shot, no cuts, continuing from this exact frame. The camera slowly turns away from the balcony glass and moves back into the apartment at eye level (1.6 m), passing the open kitchen with a marble countertop, then glides down a short hallway and through an open door into the master suite. Inside the suite: a king bed with an upholstered cream headboard, white bedding, a sage green throw, walnut nightstands with warm glowing lamps, a tall walnut wardrobe, a beige rug and a window with sheer linen curtains showing the blue-hour city lights. The camera slows down and stops at the foot of the bed, framing the bed, the lamps and the window. Architecture stays perfectly rigid; doors stay where they are; the camera never passes through walls or furniture. Constant warm 2700K lighting, light oak floor, gold LED cove line in the ceiling. Photorealistic, cinematic, 24 fps, 16:9. No people, no text, no logos, no watermark.
```

## E1 — Reuniões: recepção, área de trabalho e sala de reunião

Planta: escritório de alto padrão. A recepção fica na entrada (1), a área de trabalho no centro (3) e a sala de reunião envidraçada no canto (4).

**Prompt de imagem**

```text
Photorealistic architectural interior photograph, eye level 1.6 m, of a premium corporate office inside a luxury tower, following the attached floor plan: in the foreground the reception (room 1) with a white marble reception desk lit by a warm LED strip, a vertical walnut slat wall behind it and two cream armchairs; beyond it the open work area (room 3) with two light-oak bench desks with black monitors and small green planters; on the right, the meeting room (room 4) behind clear glass partitions with thin black frames, showing an oval white marble table with eight cognac leather chairs and a pendant light. Light travertine floor, warm white walls, brushed brass details, warm 2700K lighting, large windows with blue-hour city lights outside. Calm, quiet, after-hours atmosphere. No people, no text, no logos, no watermark.
```

**Prompt de vídeo**

```text
Single continuous shot, no cuts. Smooth gimbal dolly at eye level (1.6 m), starting at the office entrance beside the marble reception desk, gliding slowly past the walnut slat wall and the open work area, then turning gently to the right and moving through the open glass door into the meeting room. The camera slows down and stops at the corner of the room, framing the oval white marble table, the eight cognac leather chairs, the pendant light and the windows with blue-hour city lights. Glass partitions show realistic subtle reflections. Architecture stays perfectly rigid; the camera never passes through glass, walls or furniture. Constant warm lighting. Photorealistic, cinematic, 24 fps, 16:9. No people, no text, no logos, no watermark.
```

## G1 — Garagem: entrada e as três vagas

Planta: garagem de alto padrão com três vagas, parede de exposição, bancada à esquerda e canto de apoio à direita.

**Prompt de imagem**

```text
Photorealistic architectural interior photograph, eye level 1.5 m, of a luxury private garage in a high-end residential tower, following the attached floor plan, seen from the entrance: three parked cars side by side facing the camera, a silver sports coupe, a black luxury SUV and a pearl-white sedan, all without any brand logos or badges; polished light-grey floor with thin white parking lines; on the back wall a display wall of vertical walnut slats with lit glass niches holding small model cars and a warm gold LED line; on the left a light-oak workbench with neatly hung tools; on the right tall dark cabinets and a small lounge corner with a cognac leather armchair and a mini bar. Linear LED lines in the ceiling, warm and clean light, gallery-like atmosphere. No people, no text, no logos, no license plates, no watermark.
```

**Prompt de vídeo**

```text
Single continuous shot, no cuts. Smooth gimbal dolly forward at eye level (1.5 m), starting at the garage entrance and gliding slowly along the aisle in front of the three parked cars, with soft reflections moving across the car paint and the polished floor. The camera slows down and stops in front of the middle car, framing the three cars and the walnut display wall with its warm gold LED line. The cars stay perfectly still and keep their shape; no car moves, no door opens. The camera never passes through cars or walls. Constant lighting. Photorealistic, cinematic, 24 fps, 16:9. No people, no text, no brand logos, no license plates, no watermark.
```

---

## Depois da geração

Quando os arquivos estiverem em `images/`, eu:

1. confiro cada clipe com a lista "Como conferir";
2. junto R1 e R2 num vídeo só para Residências;
3. gero as versões do site em `public/film/` e troco os caminhos em `src/content/tower.ts`;
4. gero os posters novos em `public/brand/`.

---

# Plantas em 3D — vídeos da maquete

Data: 26/11/2026.

A página tem agora a parte "As plantas em 3D": três tours 3D comandados pelo scroll (residência, escritório e garagem).
Cada tour começa na maquete vista de cima, em perspectiva, como a "Visão 3D" das plantas.
Estes três vídeos transformam essa maquete numa abertura realista para cada tour.

A imagem de partida de cada vídeo é a maquete renderizada da própria cena 3D. Assim o Grok segue a disposição que já está no site.

| Clipe | Imagem de partida | Nome do vídeo |
| --- | --- | --- |
| P1 Residência | `images/referencias-3d/planta3d-apartamento.png` | `images/planta3d-apartamento.mp4` |
| P2 Escritório | `images/referencias-3d/planta3d-escritorio.png` | `images/planta3d-escritorio.mp4` |
| P3 Garagem | `images/referencias-3d/planta3d-garagem.png` | `images/planta3d-garagem.mp4` |

## Como gerar

1. **Imagem realista.** No Grok Imagine, anexe a imagem de partida e cole o "Prompt de imagem". Ele pede o mesmo enquadramento e a mesma disposição, com acabamento de foto. Escolha a opção que mantém paredes, portas e móveis no lugar.
2. **Vídeo.** Anexe a imagem escolhida e cole o "Prompt de vídeo". Use 16:9 e a maior duração disponível.
3. **Entrega.** Salve o vídeo em `images/` com o nome da tabela. Eu preparo a versão do site e coloco o vídeo como abertura do tour.

Descarte o clipe se uma parede, porta ou móvel mudar de lugar, se aparecer cômodo que não existe na maquete, ou se houver corte, texto, logotipo ou pessoa.

## P1 — Residência de 3 quartos

**Prompt de imagem**

```text
Turn this 3D architectural model into a photorealistic cutaway "dollhouse" rendering of a luxury 3-bedroom apartment, keeping exactly the same camera angle, the same walls, doors, windows and the same furniture positions as in the attached image. Roofless cutaway seen from above at a 45-degree angle, clean white wall tops. Materials: wide-plank light oak floor, warm white walls, walnut furniture, cream linen sofa and bedding with sage green accents, cognac leather armchair, white marble kitchen island and countertops, brushed brass details, glass sliding doors to the balcony. Warm 2700K interior lighting with soft realistic shadows and gentle gold LED accents. Background: deep dark night blue, softly blurred, no stars, no ground clutter. Premium real estate presentation style. No people, no text, no labels, no measurements, no logos, no watermark.
```

**Prompt de vídeo**

```text
Single continuous shot, no cuts. Photorealistic roofless cutaway model of the luxury apartment, exactly as in this image. The camera makes a slow, smooth orbit of about 60 degrees around the model while gently descending and moving closer, revealing the living and dining room, the balcony, the open kitchen and the bedrooms. The model itself stays perfectly still and rigid: walls, doors, windows and furniture never move, morph or change position, and no rooms are added. Warm interior lights glow softly; subtle light reflections move across the marble and the glass. Dark night blue background. Calm, elegant, cinematic, 24 fps, 16:9. No people, no text, no labels, no logos, no watermark.
```

## P2 — Escritório e sala de reunião

**Prompt de imagem**

```text
Turn this 3D architectural model into a photorealistic cutaway "dollhouse" rendering of a premium corporate office, keeping exactly the same camera angle, the same walls, doors, windows and the same furniture positions as in the attached image. Roofless cutaway seen from above at a 45-degree angle, clean white wall tops. Materials: light travertine floor, warm white walls, vertical walnut slat wall behind a white marble reception desk, light-oak bench desks with black monitors, a glass-walled meeting room with an oval white marble table and cognac leather chairs, a walnut executive desk and shelving with warm LED lines, brushed brass details. Warm 2700K lighting with soft realistic shadows. Background: deep dark night blue, softly blurred, no stars. Premium real estate presentation style. No people, no text, no labels, no measurements, no logos, no watermark.
```

**Prompt de vídeo**

```text
Single continuous shot, no cuts. Photorealistic roofless cutaway model of the premium office, exactly as in this image. The camera makes a slow, smooth orbit of about 60 degrees around the model while gently descending and moving closer, revealing the reception, the open work area, the glass meeting room and the executive office. The model stays perfectly still and rigid: walls, glass partitions, doors and furniture never move, morph or change position, and no rooms are added. Warm lights glow softly; subtle reflections move across the glass and the marble. Dark night blue background. Calm, elegant, cinematic, 24 fps, 16:9. No people, no text, no labels, no logos, no watermark.
```

## P3 — Garagem de três vagas

**Prompt de imagem**

```text
Turn this 3D architectural model into a photorealistic cutaway "dollhouse" rendering of a luxury private garage, keeping exactly the same camera angle, the same walls, openings and the same positions of the three cars and the furniture as in the attached image. Roofless cutaway seen from above at a 45-degree angle, clean wall tops. Three parked cars: a silver sports coupe, a black luxury SUV and a pearl-white sedan, all generic designs without any brand logos, badges or license plates. Polished light-grey floor with thin white parking lines, a back wall of vertical walnut slats with lit display niches and a warm gold LED line, a light-oak workbench with neatly hung tools on the left, tall dark cabinets and a small lounge corner with a cognac leather armchair on the right. Clean linear lighting with soft realistic shadows. Background: deep dark night blue, softly blurred, no stars. No people, no text, no labels, no logos, no watermark.
```

**Prompt de vídeo**

```text
Single continuous shot, no cuts. Photorealistic roofless cutaway model of the luxury garage, exactly as in this image. The camera makes a slow, smooth orbit of about 60 degrees around the model while gently descending and moving closer, revealing the three cars, the illuminated walnut display wall, the workbench and the lounge corner. The model stays perfectly still and rigid: walls, cars and furniture never move, morph or change position; no car moves and no door opens. Soft reflections move across the car paint and the polished floor. Dark night blue background. Calm, elegant, cinematic, 24 fps, 16:9. No people, no text, no brand logos, no license plates, no watermark.
```

## Resultado de 26/11/2026

O Grok não manteve nenhuma das três maquetes rígida durante a órbita (ver `images/referencias-3d/RELATORIO-GROK.md`).

- P1 residência: os 7 primeiros segundos ficam fiéis à maquete. Esse trecho, invertido, abre o tour da residência.
- P2 escritório: a planta muda a partir de 3 s. Não entra no site.
- P3 garagem: os carros parecem de marcas conhecidas e o SUV mostra letras no capô desde 3,5 s. Não entra no site.

Para uma nova tentativa, vale pedir clipes de 5 a 6 segundos, porque a deformação aparece na segunda metade dos clipes de 15 s.
