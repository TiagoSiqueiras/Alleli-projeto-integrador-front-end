# Alelli – Moda Feminina

Projeto Integrador desenvolvido para a disciplina de Desenvolvimento Front-end para Web.

## Autor
Nome - Tiago Muniz Siqueira

Curso - Análise e desenvolvimento de sistemas

RGM - 48435937

## Sobre o projeto

A Alelli é uma loja de moda feminina criada com o objetivo de apresentar produtos, categorias e informações de uma loja virtual.

O projeto utiliza HTML, CSS e JavaScript para desenvolver uma página simples, organizada e funcional.

## Funcionalidades

- Apresentação dos produtos da loja.
- Exibição de preços e categorias.
- Análise dos preços dos produtos com base em um valor de referência.
- Classificação dos produtos em:
  - Abaixo do limite.
  - Dentro do limite.
  - Acima do limite.
- Análise da quantidade de produtos em estoque.
- Classificação do estoque em:
  - Disponível.
  - Estoque baixo.
  - Esgotado.
- Cálculo do valor total em estoque e do preço médio dos produtos.
- Exibição dos resultados diretamente na página.

## Tecnologias utilizadas

- HTML5 – Estrutura da página.
- CSS3 – Estilização e cores.
- JavaScript – Funções, arrays, objetos e manipulação do DOM.

## Organização dos arquivos

```text
projeto-integrador/
│
├── index.html
├── README.md
│
├── css/
│   ├── reset.css
│   └── style.css
│
├── js/
│   └── script.js
│
│
│
├── Modelo1.png
├── Apresentação.MP4
│
│
└── telas/
    ├── Inicio.png
    ├── Categorias.png
    ├── Apresentação.png
    ├── AnaliseDosProdutos.png
    ├── AdicionarProduto.png
    ├── TabelaDeComparação.png
    └── CadastroClubeAlelli.png
    └──Celular1.jpg
    └──Celular2.jpg
    └──Celular3.jpg
    └──Celular4.jpg
    └──Celular5.jpg
    └──Celular6.jpg
    └──Celular7.jpg
    └──Celular8.jpg
```

## Como executar o projeto

1. Baixe ou clone este repositório do GitHub.
2. Abra a pasta do projeto no Visual Studio Code.
3. Verifique se os arquivos `index.html`, `css/style.css` e `js/script.js` estão nas pastas corretas.
4. Abra o arquivo `index.html` no navegador. Você também pode utilizar a extensão Live Server do VS Code.
5. A página da Alelli será exibida.
6. Ao carregar a página, será solicitado um preço de referência entre 1 e 1000.
7. Digite o valor desejado e confirme.
8. Os produtos serão exibidos com suas classificações de preço e estoque, além do resumo da análise.

**Observação:** para visualizar os resultados, é necessário permitir a execução do JavaScript no navegador.

## Objetivo

Aplicar os conhecimentos de desenvolvimento front-end, utilizando HTML, CSS e JavaScript para criar uma página de loja virtual e realizar uma pequena análise de dados dos produtos.

---

**Projeto Integrador – Desenvolvimento Front-end para Web**

AVALIAÇÃO PO PARES - avaliado por Isaac Cardoso:

O projeto Alelli apresenta uma proposta interessante e bem definida, com foco em uma loja de roupas femininas. Gostei da organização do conteúdo da página, que apresenta produtos, categorias, tabela de preços e recursos multimídia. Também achei positivo o uso de elementos semânticos do HTML5, como header, main, section e footer, além dos formulários com diferentes campos, labels e validações, demonstrando a aplicação dos conceitos trabalhados em aula. Outro ponto interessante é a documentação no README, que ajuda a compreender a proposta e a estrutura do projeto. No geral, é um trabalho bem desenvolvido, com uma boa organização e uma proposta criativa, que demonstra dedicação e aplicação prática dos conhecimentos adquiridos na disciplina. Parabéns pelo projeto !


## Capturas de tela do projeto: Computador

### Página inicial
![Página inicial](telas/Inicio.png)

### Categorias
![Categorias](telas/Categorias.png)

### Apresentação
![Categorias](telas/Apresentação.png)

### Analise
![Cadastro](telas/AnaliseDosProdutos.png)

### Adicionar Produtos
![Analise](telas/AdicionarProduto.png)

### Tabela
![Produtos](telas/TabelaDeComparação.png)

### Cadastro Clube Alelli
![Adicionar Produtos](telas/CadastroClubeAlelli.png)

## Celular

![Inicio](telas/Celular1.jpg)
![Categorias](telas/Celular2.jpg)
![Produtos](telas/Celular3.jpg)
![Apresentação](telas/Celular4.jpg)
![Analise dos Produtos](telas/Celular5.jpg)
![Adicionar Produtos](telas/Celular6.jpg)
![Tabela](telas/Celular7.jpg)
![Cadastro Clube Alelli](telas/Celular8.jpg)


## Tabela de Requisitos

# Checklist de Requisitos – Alelli Moda Feminina

## 2.1 – Repositório e organização

| Requisito | Linha de código / referência |
|---|---|
| Repositório no GitHub | Não possui linha de código. |
| Nome do repositório | `TiagoSiqueira-projeto-integrador-frontend` |
| Organização dos arquivos | `css/`, `js/` e `assets/` |
| Caminhos relativos | `href="./css/style.css"` |
| Nomes dos arquivos | `style.css`, `script.js`, `index.html` |
| Commits convencionais | `git commit -m "feat: adiciona análise de produtos"` |
| Branches e Pull Requests | `Aba Commits e aba Pull Requests do Git Hub` |
| Branch principal | `git push origin main` |

## 2.2 – HTML

Arquivo: `index.html`

| Requisito | Linha de código |
|---|---|
| Estrutura HTML5 | `<!DOCTYPE html>` |
| Idioma da página | `<html lang="pt-BR">` |
| Meta charset | `<meta charset="UTF-8">` |
| Meta viewport | `<meta name="viewport" content="width=device-width, initial-scale=1.0">` |
| Título da página | `<title>Alelli - Moda Feminina</title>` |
| Título principal H1 | `<h1>Alelli</h1>` |
| Parágrafo descritivo | `<p>Roupas modernas e atemporais...</p>` |
| Lista com 3 ou mais itens | `<ul class="grade-categorias">` |
| Tabela com linhas e colunas | `<table>`, `<tr>`, `<th>` e `<td>` |
| Link externo | `<a href="https://www.instagram.com/alellioficial/" target="_blank" rel="noopener noreferrer">` |
| Imagem com texto alternativo | `<img class="imagem-colecao" src="assets/images/modelo1.png" alt="Modelo usando um conjunto preto da coleção Alelli">` |
| Header | `<header id="cabecalho">` |
| Nav | `<nav class="navegacao" aria-label="Navegação principal">` |
| Main | `<main id="inicio">` |
| Footer | `<footer>` |
| Duas ou mais seções com títulos | `<section class="card" id="colecao">` |
| Formulário com 4 ou mais campos | `<form action="#" method="get">` |
| Labels associados | `<label for="nome">Nome completo:</label>` |
| Fieldset | `<fieldset>` |
| Legend | `<legend>Dados da Cliente (receba ofertas exclusivas)</legend>` |
| Campos obrigatórios | `required` |
| Validação min e max | `min="34" max="52"` |
| Vídeo com dois formatos | `<source src="assets/videos/apresentacao.mp4" type="video/mp4">` e `<source src="assets/videos/apresentacao.webm" type="video/webm">` |
| Poster do vídeo | `poster="assets/images/modelo1.png"` |
| Preload | `preload="none"` |
| Comentário sobre preload | `<!-- preload="none" evita baixar o vídeo antes de a pessoa decidir reproduzi-lo. -->` |
| SVG ou Canvas | `<svg class="grafico" viewBox="0 0 600 270">` |
| Acessibilidade do gráfico | `<title id="titulo-grafico">` e `<desc id="descricao-grafico">` |

## 2.3 – CSS

Arquivos: `css/reset.css` e `css/style.css`

| Requisito | Linha de código |
|---|---|
| Reset CSS conectado | `<link rel="stylesheet" href="./css/reset.css">` |
| Style CSS conectado | `<link rel="stylesheet" href="./css/style.css">` |
| Box-sizing global | `* { box-sizing: border-box; }` |
| Variáveis CSS | `:root { --cor-principal: #8b7465; }` |
| Classes CSS | `.card { ... }` |
| Seletores por ID | `#cabecalho { ... }` |
| Seletor combinador | `#cabecalho > p { ... }` |
| Box Model | `padding: var(--espacamento); margin-bottom: 1.5rem; border: 1px solid var(--cor-secundaria);` |
| Link não visitado | `a:link { color: var(--cor-principal); }` |
| Link visitado | `a:visited { color: #766052; }` |
| Link ao passar o mouse | `a:hover { color: #3700ff; }` |
| Link ao clicar | `a:active { color: #594538; }` |
| Estilização da tabela | `th, td { border: 1px solid var(--cor-secundaria); padding: 0.7rem; }` |
| Estilização das listas | `.grade-categorias { list-style: none; }` |
| Unidade rem | `font-size: 1rem;` |
| Comentário sobre rem | `/* REM: 1rem acompanha o tamanho-base da fonte do navegador... */` |
| Flexbox | `.menu { display: flex; justify-content: center; align-items: center; }` |
| Item ativo | `.menu a.ativo { ... }` |
| Dropdown | `.item-dropdown:hover .submenu { display: block; }` |
| Menu sticky | `.navegacao { position: sticky; top: 0; }` |
| Menu hambúrguer | `.menu-icone { display: none; cursor: pointer; }` |
| CSS Grid | `.grade-categorias { display: grid; grid-template-columns: repeat(3, 1fr); }` |
| Pseudo-classe estrutural | `.categoria-item:nth-child(2) { ... }` |
| Transformação | `.categoria-item:hover { transform: translateY(-0.25rem); }` |
| Responsividade | `@media (max-width: 700px) { ... }` |
| Responsividade adicional | `@media (max-width: 480px) { ... }` |

## 2.4 – JavaScript

Arquivo: `js/script.js`

| Requisito | Linha de código |
|---|---|
| Array de objetos | `const produtos = [` |
| Cinco objetos ou mais | `{ id: 1, nome: "Vestido Midi", preco: 159.90, estoque: 10, categoria: "vestido", favorito: false }` |
| Três propriedades ou mais | `nome`, `preco`, `estoque`, `categoria`, `favorito` |
| Estrutura if | `if (preco < limite * 0.8)` |
| Estrutura else if | `else if (preco <= limite)` |
| Estrutura else | `else { return { texto: "Acima do limite", classe: "acima" }; }` |
| Estrutura switch | `switch (categoria) {` |
| Estrutura for | `for (const produto of itens) {` |
| Acumulador | `quantidadeEstoque += produto.estoque;` |
| Estrutura while | `while (indice < filtrados.length) {` |
| Função de cálculo | `function calcularValorEstoque(produto) {` |
| Função de classificação | `function classificarPreco(preco) {` |
| Função de formatação | `function formatarCategoria(categoria) {` |
| Uso de const | `const produtos = [` |
| Uso de let | `let proximoId = 6;` |
| Conversão Number | `const preco = Number(document.querySelector("#precoProduto").value);` |
| Retorno de função | `return produto.preco * produto.estoque;` |
| Uso de arrays | `const produtos = [...]` |
| Método map | `.map(produto => produto)` |
| Método filter | `.filter(produto => produto.nome.toLowerCase().includes(texto) ...)` |
| Método reduce | `return itens.reduce((total, produto) => {` |
| Manipulação do DOM | `document.createElement("li")` |
| textContent | `nome.textContent = produto.nome;` |
| classList | `item.classList.add("produto-analise", preco.classe, estoque.classe);` |
| Evento de clique | `lista.addEventListener("click", ouvirLista);` |
| Evento de busca | `busca.addEventListener("input", desenhar);` |
| Evento do filtro | `botaoFiltro.addEventListener("click", alternarFiltro);` |
| Evento de formulário | `formulario.addEventListener("submit", adicionarProduto);` |
| Delegação de eventos | `evento.target.closest("button[data-acao]")` |
| Atualização dinâmica | `lista.replaceChildren(...filtrados.map(criarItem));` |
| Atualização do resumo | `resumo.textContent = ...` |
| Segurança | `nome.textContent = produto.nome;` |
| Conexão com HTML | `<script src="./js/script.js" defer></script>` |

## 3 – README

Arquivo: `README.md`

| Requisito | Linha de código |
|---|---|
| Título do projeto | `# Alelli – Moda Feminina` |
| Descrição | `## Sobre o projeto` |
| Tecnologias utilizadas | `## Tecnologias utilizadas` |
| Funcionalidades | `## Funcionalidades` |
| Organização dos arquivos | `## Organização dos arquivos` |
| Como executar | `## Como executar o projeto` |
| Capturas de tela desktop | `![Versão Desktop](assets/images/print-desktop.png)` |
| Capturas de tela mobile | `![Versão Mobile](assets/images/print-mobile.png)` |

---

**Projeto Integrador – Desenvolvimento Front-end para Web**
