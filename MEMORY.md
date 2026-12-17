# Memória do Palais Tower

## Próxima retomada: números reais da viabilidade

Em 14 de dezembro de 2026, o responsável pelo projeto pediu os números reais do empreendimento e está esperando a resposta. Quando eles chegarem, comece por esta tarefa:

1. Preencha a coluna azul da aba **Viabilidade** da [planilha](scrapes/mercado-paraguai/2026-12-02/Mercado-e-viabilidade.xlsx) com o custo do terreno, a área construída, a área vendável, o orçamento da obra, o cronograma de recebimentos, os tributos e a margem desejada.
2. Recalcule o preço médio necessário por m² vendável. O cenário ilustrativo de US$ 850/m² de obra exige US$ 2.433/m² para margem de 20%.
3. Compare o resultado com as três ofertas familiares de Ciudad del Este, que pedem US$ 2.166–2.339/m².
4. Monte a tabela de preços por andar, vista, tipologia e vagas, mantendo a receita total necessária.
5. Atualize o [relatório](scrapes/mercado-paraguai/2026-12-02/HANDOFF.md) e as [lacunas](scrapes/mercado-paraguai/2026-12-02/GAP-FINAL.md) com o que foi confirmado.

Se algum número faltar, liste o que falta e use o valor ilustrativo da planilha apenas como hipótese identificada.

As pastas `pdf-out/` e `scrapes/` ficam fora do git (commit `1204517`). Elas existem no SSD, e a cópia de recuperação é o ZIP descrito na seção seguinte. A `main` local e a do GitHub estavam iguais nesta data.

## Percurso exterior de 17 de dezembro de 2026

A Vercel publicou o commit `0206c2d` da branch `main` em [palaisinmueble.vercel.app](https://palaisinmueble.vercel.app/). A conferência por SHA-256 encontrou o mesmo conteúdo no build local e no endereço público para a abertura, o JavaScript, o CSS, o pôster, os dois filmes e a página do hall.

A abertura publicada apresenta a torre ao amanhecer, ao meio-dia, no fim da tarde e ao anoitecer. A câmera sai da vista geral, acompanha as sacadas e chega aos arcos iluminados. No computador, a rolagem continua no filme do hall. O botão **Ver um dia na torre** também abre o percurso no celular e leva o visitante ao hall ao terminar.

Após a revisão gravada, o filme passou a usar a [órbita original da fachada](images/fachada.mp4) em 1248 × 1664, com 20 segundos a 24 quadros por segundo. A capa e o filme começam no mesmo enquadramento. A câmera permanece fixa durante a primeira mudança de luz e depois segue até os arcos. A luz é ilustrativa. A inclusão do terreno real depende das fotos e da orientação do local.

O [roteiro de iluminação](scripts/grade-tower-day.py), o [filme local](public/film/torre-do-amanhecer-ao-anoitecer.mp4) e o [documento de design](DESIGN.md) permitem retomar esta versão.

O teste no Chrome repetiu a rolagem de ida e volta na janela de 1440 × 682 do Jam. Também verificou a entrada automática no hall em 390 × 844 e a reprodução com movimento reduzido em 320 e 1440 px. O filme só foi requisitado depois da interação. A edição do celular tem 720 × 960 e 6,7 MB. A verificação TypeScript e o build passaram.

## Dossiê imobiliário de 2 de dezembro de 2026

A referência de retomada é o [relatório da pesquisa](scrapes/mercado-paraguai/2026-12-02/HANDOFF.md). O [dossiê de apresentação](pdf-out/dossie-mercado-paraguai/Dossie-Palais-Tower.pdf) reúne 130 páginas. As dez primeiras apresentam o mercado e a simulação financeira. A [planilha editável](scrapes/mercado-paraguai/2026-12-02/Mercado-e-viabilidade.xlsx) contém as 236 ofertas, os 885 itens CAPACO e as fórmulas de viabilidade. Os [pontos a confirmar](scrapes/mercado-paraguai/2026-12-02/GAP-FINAL.md) orientam a próxima atualização.

A pesquisa abrange Ciudad del Este, Assunção e Hernandarias, do altíssimo padrão ao segmento C. A faixa de US$ 2.166–2.339/m² vem de três ofertas familiares em Ciudad del Este. O cenário central de US$ 2.433/m² para margem de 20% usa premissas ilustrativas. A tabela comercial do Palais depende das áreas definitivas e do orçamento real.

Os dados, as fontes, os arquivos de composição e a conferência visual estão nas duas pastas acima. O arquivo de recuperação desta edição fica no disco interno do Mac em `~/Library/Application Support/Palais/Backups/Palais-Dossie-2026-12-02.zip`. O ZIP contém um manifesto SHA-256 e instruções de restauração.

## Versão publicada em 27 de novembro de 2026

A versão do site com Montserrat corresponde ao commit `48c4749`. A Vercel publica a branch `main` do repositório [EvotechBrazil/palaisinmueble](https://github.com/EvotechBrazil/palaisinmueble). O endereço de produção é [palaisinmueble.vercel.app](https://palaisinmueble.vercel.app).

A página inicial, a residência e a visita à torre foram verificadas no Chrome em quatro larguras (320, 390, 768 e 1440 px). Os títulos e controles couberam na tela. As três páginas carregaram o mesmo arquivo local da Montserrat. A definição compartilhada fica em `src/styles/typography.css`.

A abertura carrega primeiro a imagem da fachada. No computador, a rolagem inicia os filmes dos capítulos. No celular, o visitante pode abrir os ambientes diretamente pela capa.

## Decisões para os próximos trabalhos

- O empreendimento se chama **Palais Tower**, em Ciudad del Este. A fachada de referência tem esse nome nos dois letreiros. A cozinha e a residência aprovadas servem de referência para escala, materiais, iluminação e acabamento.
- As plantas e as proporções são ilustrativas até a entrega das plantas originais. Para novos ambientes, consulte o acervo de Thiago Lemos em `imob IA` no SSD, especialmente os guias Site de 10K e Site de 30K. Os originais editáveis e as referências estão descritos em [DESIGN.md](DESIGN.md).
- A capa usa **PALAIS TOWER** em Montserrat Bold (700). Títulos de seção usam SemiBold (600), subtítulos e controles usam Medium (500), e textos e campos usam Regular (400).
- A [galeria de ambientes](https://palaisinmueble.vercel.app/#plantas) reúne residência, escritório, garagem, entrada, lazer e torre. As fotos ampliadas têm navegação por botões, teclado e gesto horizontal. A edição `621f57d` também refinou a fachada em 3D e os reflexos e sombras da garagem, que reúne Ferrari 458 Italia, Range Rover Sport e Porsche 911 Carrera 4S.
- A trilha publicada é **Luz na varanda**, bossa nova instrumental. O visitante inicia ou pausa a faixa pelo botão Música. A implementação está no commit `3c110bb`.
- O formulário **Pedir a apresentação** envia os dados para `/api/apresentacao` e só exibe o protocolo depois da gravação. Os pedidos de produção ficam no armazenamento privado da Vercel.
