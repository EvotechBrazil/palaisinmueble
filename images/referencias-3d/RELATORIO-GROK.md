# Relatório — plantas 3D no Grok Imagine

Data: 26/11/2026.

Nenhum dos três vídeos passou no aceite. Os três ficaram com o sufixo `-revisar`. Os nomes oficiais (`planta3d-apartamento.mp4`, `planta3d-escritorio.mp4`, `planta3d-garagem.mp4`) não foram gravados.

Os vídeos não foram convertidos, recortados nem comprimidos. Nada foi colocado no site.

## P1 — apartamento

Imagem salva: `images/referencias-3d/planta3d-apartamento-foto.png` (1280×720).

Vídeo salvo: `images/planta3d-apartamento-revisar.mp4`.

ffprobe: `width=1280|height=720|r_frame_rate=24/1|duration=15.041667`.

Tentativas de imagem: 1 rodada, 4 opções. A terceira opção foi a escolhida.

Tentativas de vídeo: 4. Nenhuma passou. A tentativa 2 foi a que menos deformou a maquete.

Aceite do vídeo:

- Plano contínuo, sem corte e sem zoom brusco: ok.
- Primeiro quadro igual à imagem anexada: ok.
- Maquete parada e rígida: falhou. A ilha da cozinha cresce. Surgem armários, uma luminária de piso e uma planta que não estão na imagem de partida.
- Nenhum cômodo novo: ok. Os três quartos, os dois banheiros, a sala, a varanda e a cozinha continuam. A cozinha ganha móveis.
- A luz não muda de repente: ok.
- Sem pessoas, texto, letreiro, medida, logotipo, marca ou marca d'água: ok nas amostras.

Diferença em relação à imagem de entrada: os materiais ficaram mais reais (carvalho, mármore, linho) e o fundo perdeu as estrelas, como o prompt pedia. A cama da suíte ficou mais definida do que no bloco da maquete original.

## P2 — escritório

Imagem salva: `images/referencias-3d/planta3d-escritorio-foto.png` (1280×720).

Vídeo salvo: `images/planta3d-escritorio-revisar.mp4`.

ffprobe: `width=1280|height=720|r_frame_rate=24/1|duration=15.041667`.

Tentativas de imagem: 1 rodada, 4 opções. A primeira opção foi a escolhida. As outras mudaram a sala de reunião ou moveram a mesa oval para a área de trabalho.

Tentativas de vídeo: 4. Nenhuma passou. A tentativa 2 foi a salva. A tentativa 3 teve uma imagem dupla no meio do clipe.

Aceite do vídeo:

- Plano contínuo, sem corte e sem zoom brusco: ok na tentativa salva. A tentativa 3 falhou por sobreposição.
- Primeiro quadro igual à imagem anexada: ok.
- Maquete parada e rígida: falhou. As bancadas e as cadeiras se multiplicam. A recepção muda de forma. Surge uma mesa de reunião grande.
- Nenhum cômodo novo: falhou. A área de trabalho vira outro escritório no fim do clipe.
- A luz não muda de repente: falhou junto com a mudança da cena.
- Sem pessoas, texto, letreiro, medida, logotipo, marca ou marca d'água: ok nas amostras.

Diferença em relação à imagem de entrada: o balcão da recepção virou mármore e a estante ganhou luz, como o prompt pedia. O fundo perdeu as estrelas. A foto não criou a mesa oval grande porque ela não está clara na maquete de entrada.

## P3 — garagem

Imagem salva: `images/referencias-3d/planta3d-garagem-foto.png` (1280×720).

Vídeo salvo: `images/planta3d-garagem-revisar.mp4`.

ffprobe: `width=1280|height=720|r_frame_rate=24/1|duration=15.041667`.

Tentativas de imagem: 3 rodadas, 12 opções. Nenhuma passou no item de marca. A opção salva é a da segunda rodada que melhor manteve bancada, parede de ripas, nichos, três vagas e o canto envidraçado.

Tentativas de vídeo: 4. Nenhuma passou. A tentativa 1 foi a salva.

Aceite do vídeo:

- Plano contínuo, sem corte e sem zoom brusco: ok.
- Primeiro quadro igual à imagem anexada: ok.
- Maquete parada e rígida: falhou. Os três carros mudam de frente e de grade. No fim, o SUV ganha letras no capô.
- Nenhum cômodo novo: ok.
- A luz não muda de repente: falhou. As linhas de LED ficam mais fortes no fim.
- Sem pessoas, texto, letreiro, medida, logotipo, marca ou marca d'água: falhou. Aparecem letras no capô e grades que leem como marca.

Diferença em relação à imagem de entrada: os carros deixaram de ser blocos e passaram a parecer modelos conhecidos. O fundo perdeu as estrelas. A posição das três vagas, da bancada e do canto com a poltrona foi mantida na foto.
