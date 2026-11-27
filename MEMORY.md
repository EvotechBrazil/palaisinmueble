# Memória do Palais Tower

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
