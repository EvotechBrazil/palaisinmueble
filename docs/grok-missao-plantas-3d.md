# Missão para o Grok — vídeos das plantas em 3D da Palais Tower

Copie tudo abaixo da linha e cole no Grok.

---

MISSÃO: gerar 3 vídeos das PLANTAS EM 3D (maquete vista de cima, sem teto) da Palais Tower, usando o Grok Imagine. Não são vídeos de dentro dos ambientes. Esses já existem e não devem ser refeitos.

REGRAS GERAIS (valem para toda a missão)
1. Faça só o que está nesta missão. Não altere, não apague e não renomeie nenhum arquivo do projeto além dos que esta missão manda criar.
2. Não mexa em `src/`, `public/`, `docs/`, `package.json`, nem nos vídeos que já existem em `images/`. Não faça commit, push nem publicação.
3. Não sobrescreva arquivo existente. Se um nome de saída já existir, pare e me avise.
4. Esta máquina tem 8 GB de RAM. Comando pesado (ffmpeg de conversão, build, testes) passa pela fila: `heavy <comando>`. `ffprobe` não precisa da fila. Antes de gravar vídeo, confira `df -h /System/Volumes/Data` e mantenha pelo menos 10 GB livres.
5. Em todo resultado: sem pessoas, sem texto, sem letreiro, sem medidas, sem logotipo, sem marca de carro, sem placa, sem marca d'água.
6. Não invente cômodo, piscina, escada, mezanino, andar ou móvel que não esteja na imagem de partida.

ARQUIVOS DE ENTRADA (imagens de partida, maquetes renderizadas do site)
- P1: /Volumes/Dados/Projetos/Palais/images/referencias-3d/planta3d-apartamento.png
- P2: /Volumes/Dados/Projetos/Palais/images/referencias-3d/planta3d-escritorio.png
- P3: /Volumes/Dados/Projetos/Palais/images/referencias-3d/planta3d-garagem.png

ARQUIVOS DE SAÍDA (nomes exatos)
- P1 imagem: /Volumes/Dados/Projetos/Palais/images/referencias-3d/planta3d-apartamento-foto.png
- P1 vídeo: /Volumes/Dados/Projetos/Palais/images/planta3d-apartamento.mp4
- P2 imagem: /Volumes/Dados/Projetos/Palais/images/referencias-3d/planta3d-escritorio-foto.png
- P2 vídeo: /Volumes/Dados/Projetos/Palais/images/planta3d-escritorio.mp4
- P3 imagem: /Volumes/Dados/Projetos/Palais/images/referencias-3d/planta3d-garagem-foto.png
- P3 vídeo: /Volumes/Dados/Projetos/Palais/images/planta3d-garagem.mp4
- Relatório: /Volumes/Dados/Projetos/Palais/images/referencias-3d/RELATORIO-GROK.md

FLUXO DE CADA CLIPE (repita para P1, P2 e P3, nesta ordem)
1. ETAPA DE IMAGEM: anexe a imagem de entrada e use o "Prompt de imagem" do clipe, sem mudar nenhuma palavra. Gere até 4 opções.
2. Escolha a opção que passa em todos os itens do "Aceite da imagem". Se nenhuma passar, gere de novo (no máximo 3 rodadas). Salve a escolhida com o nome de saída da imagem.
3. ETAPA DE VÍDEO: anexe a imagem escolhida e use o "Prompt de vídeo" do clipe, sem mudar nenhuma palavra. Formato 16:9. Maior duração disponível (alvo: 15 s). 24 fps.
4. Assista ao clipe inteiro e confira o "Aceite do vídeo". Se falhar, gere de novo (no máximo 4 tentativas). Salve o aprovado com o nome de saída do vídeo.
5. Se nenhuma tentativa passar, salve a melhor com o sufixo `-revisar` (exemplo: `planta3d-apartamento-revisar.mp4`) e anote no relatório qual item falhou.

ACEITE DA IMAGEM (todos obrigatórios)
- Mesmo enquadramento e mesmo ângulo de câmera da imagem de entrada.
- Mesma quantidade de cômodos e de paredes internas, nas mesmas posições.
- Portas, janelas e móveis principais nos mesmos lugares.
- Maquete sem teto, vista de cima em perspectiva, com o topo das paredes limpo.
- Fundo escuro azul-noite, sem estrelas e sem chão de cidade.
- Nada da regra 5 e da regra 6.

ACEITE DO VÍDEO (todos obrigatórios)
- Um plano contínuo, sem corte, sem salto de câmera e sem zoom brusco.
- O primeiro quadro é igual à imagem anexada.
- A maquete fica parada e rígida: nenhuma parede, porta, janela, móvel ou carro muda de forma, de lugar ou some.
- Nenhum cômodo novo aparece durante a órbita.
- A luz não muda de repente.
- Nada da regra 5.

---

P1 — RESIDÊNCIA DE 3 QUARTOS
Entrada: planta3d-apartamento.png
O que a maquete tem (para conferir): no fundo, três quartos lado a lado (suíte à esquerda, quarto 1 e quarto 2); à direita, a sala de estar com sofá, tapete, TV e a varanda envidraçada no fundo; embaixo à direita, a mesa de jantar para seis; no centro, a cozinha com ilha branca e geladeira escura; à esquerda, dois banheiros; porta de entrada na parede da frente.

Prompt de imagem:
```text
Photorealistic architectural cutaway rendering of this exact 3D model of a luxury 3-bedroom apartment. Keep exactly the same camera angle, framing, walls, doors, windows, rooms and furniture positions as the attached image; change only materials and lighting. Roofless dollhouse view from above at about 45 degrees, clean white wall tops. Rooms, all kept in place: three bedrooms along the back wall, the living room with sofa, rug, TV and glass balcony on the right, a dining table for six in the front right, the kitchen with a white island and dark fridge in the center, two bathrooms on the left, the entrance door in the front wall. Materials: wide-plank light oak floor, warm white walls, walnut furniture, cream linen sofa and bedding with sage green accents, cognac leather armchair, white marble island, brushed brass details, glass balcony doors. Warm 2700K interior light, soft realistic shadows, subtle gold LED accents. Background: plain dark night blue, softly blurred, no stars, no ground. Premium real estate presentation. No people, no text, no labels, no measurements, no logos, no watermark.
```

Prompt de vídeo:
```text
Single continuous shot, no cuts, starting exactly on this frame. Photorealistic roofless cutaway model of the luxury apartment, exactly as in this image. The camera performs one slow, smooth clockwise orbit of about 60 degrees around the model while gently descending and moving slightly closer, ending on a three-quarter view of the living room, balcony and kitchen. The model is completely static and rigid: walls, doors, windows and furniture never move, bend, morph, appear or disappear, and no rooms are added. Constant warm interior lighting; only soft reflections move across the marble, the glass and the wood. Plain dark night blue background. Calm, elegant, cinematic, 24 fps, 16:9. No people, no text, no labels, no logos, no watermark.
```

---

P2 — ESCRITÓRIO E SALA DE REUNIÃO
Entrada: planta3d-escritorio.png
O que a maquete tem: à esquerda, copa, banheiro e depósito; no centro, a recepção com balcão e painel de ripas de madeira, e atrás dele a área de trabalho com duas bancadas e monitores; à direita no fundo, a sala de reunião com divisória de vidro, mesa oval branca e cadeiras caramelo; à direita na frente, a sala executiva com mesa e estante de nogueira; porta de entrada na parede da frente.

Prompt de imagem:
```text
Photorealistic architectural cutaway rendering of this exact 3D model of a premium corporate office. Keep exactly the same camera angle, framing, walls, glass partitions, doors, windows, rooms and furniture positions as the attached image; change only materials and lighting. Roofless dollhouse view from above at about 45 degrees, clean white wall tops. Rooms, all kept in place: pantry, restroom and storage on the left; in the center the reception with a white marble desk in front of a vertical walnut slat wall, and behind it the open work area with two light-oak bench desks and black monitors; at the back right a glass-walled meeting room with an oval white marble table and cognac leather chairs; at the front right an executive office with a walnut desk and walnut shelving with warm LED lines. Light travertine floor, warm white walls, brushed brass details. Warm 2700K light, soft realistic shadows. Background: plain dark night blue, softly blurred, no stars, no ground. Premium real estate presentation. No people, no text, no labels, no measurements, no logos, no watermark.
```

Prompt de vídeo:
```text
Single continuous shot, no cuts, starting exactly on this frame. Photorealistic roofless cutaway model of the premium office, exactly as in this image. The camera performs one slow, smooth clockwise orbit of about 60 degrees around the model while gently descending and moving slightly closer, ending on a three-quarter view of the glass meeting room and the reception. The model is completely static and rigid: walls, glass partitions, doors and furniture never move, bend, morph, appear or disappear, and no rooms are added. Constant warm lighting; only soft reflections move across the glass and the marble. Plain dark night blue background. Calm, elegant, cinematic, 24 fps, 16:9. No people, no text, no labels, no logos, no watermark.
```

---

P3 — GARAGEM DE TRÊS VAGAS
Entrada: planta3d-garagem.png
O que a maquete tem: três carros estacionados lado a lado, de frente para a abertura (cupê prata à esquerda, SUV preto no meio, sedã branco-pérola à direita); no fundo, parede de ripas de nogueira com nichos iluminados e linha de LED dourada; à esquerda, bancada de oficina com ferramentas; à direita, armários escuros e um canto de apoio envidraçado com poltrona de couro; abertura larga na parede da frente.

Prompt de imagem:
```text
Photorealistic architectural cutaway rendering of this exact 3D model of a luxury private garage. Keep exactly the same camera angle, framing, walls, openings, the three car positions and all furniture positions as the attached image; change only materials and lighting. Roofless dollhouse view from above at about 45 degrees, clean wall tops. Three parked cars side by side facing the opening: a silver sports coupe on the left, a black luxury SUV in the middle, a pearl-white sedan on the right, all generic designs with no brand logos, no badges and no license plates. Back wall of vertical walnut slats with lit display niches and a warm gold LED line; a light-oak workbench with neatly hung tools on the left; tall dark cabinets and a small glass-walled lounge corner with a cognac leather armchair on the right; polished light-grey floor with thin white parking lines. Clean linear lighting, soft realistic shadows. Background: plain dark night blue, softly blurred, no stars, no ground. No people, no text, no labels, no logos, no license plates, no watermark.
```

Prompt de vídeo:
```text
Single continuous shot, no cuts, starting exactly on this frame. Photorealistic roofless cutaway model of the luxury garage, exactly as in this image. The camera performs one slow, smooth clockwise orbit of about 60 degrees around the model while gently descending and moving slightly closer, ending on a three-quarter view of the three cars and the illuminated walnut display wall. The model is completely static and rigid: walls, cars and furniture never move, bend, morph, appear or disappear; no car moves, no car door opens, no lights switch on or off. Only soft reflections move across the car paint and the polished floor. Plain dark night blue background. Calm, elegant, cinematic, 24 fps, 16:9. No people, no text, no brand logos, no license plates, no watermark.
```

---

DEPOIS DE CONCLUIR OS TRÊS VÍDEOS
1. Confira cada vídeo salvo com:
   `ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -show_entries format=duration -of compact=p=0 <arquivo>`
   O vídeo precisa estar em 16:9 e ter pelo menos 8 s.
2. Escreva o relatório em /Volumes/Dados/Projetos/Palais/images/referencias-3d/RELATORIO-GROK.md com, para cada clipe:
   - nome do arquivo de imagem e de vídeo salvos;
   - resultado do ffprobe (largura, altura, fps, duração);
   - quantas tentativas de imagem e de vídeo foram feitas;
   - cada item do "Aceite do vídeo" com "ok" ou com o que falhou;
   - qualquer diferença que você notou em relação à imagem de entrada.
3. Não converta, não recorte e não comprima os vídeos. Não coloque nada no site. O Claude prepara as versões do site depois.
4. Termine com uma mensagem curta: "Pronto: 3 vídeos das plantas em 3D em images/. Relatório em images/referencias-3d/RELATORIO-GROK.md." Se algum clipe ficou com `-revisar`, diga qual e por quê.
5. Pare aí. Não comece outra tarefa.
