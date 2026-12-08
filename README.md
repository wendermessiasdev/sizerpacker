# SizePacker

O SizePacker é uma página estática feita somente com HTML, CSS e JavaScript, sem backend ou dependências. Os arquivos da interface ficam separados em `index.html`, `styles.css` e `script.js`. O rodapé usa `assinatura-messias-dev.svg`, um SVG independente que não precisa do PNG original. O arquivo `assinatura_dev.html` contém o trecho reutilizável da assinatura com a frase “Código, proteção e confiança.” e o e-mail de contato. A página organiza visualmente os vídeos selecionados em três grupos — mais pesados, intermediários e mais leves — usando apenas o nome e o tamanho dos arquivos.

Os arquivos são ordenados do maior para o menor e divididos em três listas sequenciais com quantidades equilibradas. Se a quantidade não puder ser dividida igualmente, os arquivos excedentes ficam nos grupos mais pesados primeiro.

## Privacidade e limites

- O programa consulta somente `File.name` e `File.size` fornecidos pelo navegador.
- O conteúdo dos vídeos não é aberto, lido, enviado, decodificado nem analisado.
- Nenhum arquivo é salvo, movido, renomeado ou alterado.
- A página mostra uma simulação. O usuário cria as pastas e reorganiza os arquivos manualmente.
- Não há backend, Python, Node.js, dependências ou etapa de compilação.

## Publicar no GitHub Pages

1. Envie `index.html`, `styles.css`, `script.js`, `assinatura-messias-dev.svg` e este `README.md` para a raiz do repositório GitHub. O arquivo `assinatura_dev.html` é opcional e pode ser copiado junto do SVG para reutilizar o rodapé em outros projetos.
2. No repositório, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**.
4. Selecione a branch `main` e a pasta `/(root)`, depois salve.
5. Abra o endereço publicado pelo GitHub Pages.

Também é possível abrir `index.html` diretamente no Chrome. O seletor do navegador permite escolher vários vídeos.
