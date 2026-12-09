# Geração de PDF com React PDF

Projeto didático em português que demonstra como gerar um relatório PDF personalizado com React e `@react-pdf/renderer`.

## Requisitos

- Node.js 18 ou superior
- npm

## Executar o exemplo

```bash
npm install
npm run dev
```

Abra no navegador o endereço local mostrado pelo Vite. Edite título, autor, data, resumo executivo e conclusão. Use **Adicionar parágrafo** para incluir um ou mais parágrafos destacados em verde; cada um pode ser removido individualmente. Em seguida, clique em **Baixar relatório em PDF**.

## Como funciona

1. `src/App.jsx` guarda os campos do formulário e a lista dinâmica de parágrafos destacados no estado do React.
2. `src/ReportDocument.jsx` recebe esses dados e monta o documento com `Document`, `Page`, `Text`, `View` e `StyleSheet` da biblioteca. Resumo, parágrafos destacados e conclusão são escritos pelo usuário; campos vazios não adicionam texto de exemplo ao PDF.
3. `PDFDownloadLink` gera o PDF e apresenta o link de download. O nome do arquivo gerado é `relatorio-exemplo.pdf`.
4. A prévia na tela é HTML simples. O PDF final é montado separadamente pelo componente `ReportDocument`.

## Pacote explorado

`@react-pdf/renderer` é uma biblioteca para criar arquivos PDF usando componentes React próprios para documentos. Ela não converte automaticamente o HTML da página: o layout do PDF é definido explicitamente com componentes como `Document`, `Page`, `Text` e `View`.

## Arquivos principais

- `src/App.jsx`: formulário, estado e botão de download.
- `src/ReportDocument.jsx`: estrutura e estilos do PDF.
- `src/styles.css`: estilos da interface web.

## Link dos Slides
https://canva.link/8zgt7p3m5c50x6m

