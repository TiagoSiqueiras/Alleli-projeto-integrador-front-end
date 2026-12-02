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

## Checklist de Requisitos do Projeto

### 2.1 – Repositório e Organização

| Requisito | Descrição |
|---|---|
| Repositório no GitHub | Projeto organizado em um repositório público. |
| Nome do repositório | `projeto-integrador-frontend-[seunome]`. |
| Organização dos arquivos | Separação em pastas para HTML, CSS, JavaScript, imagens e vídeos. |
| Caminhos relativos | Utilização de caminhos relativos para conectar os arquivos. |
| Nomes dos arquivos | Utilização de nomes em letras minúsculas. |
| Commits convencionais | Utilização de mensagens organizadas nos commits. |
| Branches e Pull Requests | Desenvolvimento utilizando branches e Pull Requests. |
| Branch principal | Versão final do projeto na branch `main`. |

### 2.2 – HTML

| Requisito | Implementação no projeto |
|---|---|
| Estrutura HTML5 | Utilização de `DOCTYPE`, `html`, `head` e `body`. |
| Idioma da página | `lang="pt-BR"`. |
| Meta charset | Configuração UTF-8. |
| Meta viewport | Configuração para adaptação a diferentes telas. |
| Título da página | Alelli – Moda Feminina. |
| Título principal | Utilização da tag `h1`. |
| Parágrafo descritivo | Apresentação da loja e de sua proposta. |
| Lista com 3 ou mais itens | Lista de categorias de produtos. |
| Tabela com linhas e colunas | Tabela de produtos e preços. |
| Link externo | Link para o Instagram da loja. |
| Imagem com texto alternativo | Imagem da coleção com atributo `alt`. |
| Elementos semânticos | Utilização de `header`, `nav`, `main`, `section` e `footer`. |
| Seções com títulos | Seções de coleção, análise de produtos e cadastro. |
| Formulário com 4 ou mais campos | Formulário Clube Alelli. |
| Labels associados aos campos | Utilização de `label` e `for`. |
| Fieldset e legend | Organização dos campos do formulário. |
| Campos obrigatórios | Utilização do atributo `required`. |
| Validação de campos | Utilização de `min`, `max` e `maxlength`. |
| Vídeo com dois formatos | Utilização de arquivos MP4 e WebM. |
| Poster do vídeo | Imagem de capa para o vídeo. |
| Preload | Utilização de `preload="none"` com comentário explicativo. |
| SVG ou Canvas | Gráfico de comparação dos preços dos produtos. |
| Acessibilidade do gráfico | Utilização de título e descrição no SVG. |

### 2.3 – CSS

| Requisito | Implementação no projeto |
|---|---|
| Arquivo reset.css | Arquivo conectado ao HTML. |
| Arquivo style.css | Arquivo conectado ao HTML. |
| Box-sizing | Utilização de `box-sizing: border-box`. |
| Variáveis CSS | Variáveis definidas em `:root`. |
| Classes CSS | Utilização de classes para estilização dos elementos. |
| Seletores por ID | Utilização de seletores como `#cabecalho` e `#analise`. |
| Seletores combinadores | Utilização de `#cabecalho > p`. |
| Box Model | Aplicação de margin, padding, border e width. |
| Pseudo-classes de links | Utilização de `:link`, `:visited`, `:hover` e `:active`. |
| Estilização de tabelas | Formatação de linhas, colunas e cabeçalhos. |
| Estilização de listas | Formatação das categorias, navegação e produtos. |
| Unidade rem | Utilização de `rem` nos tamanhos de fonte. |
| Comentário sobre rem | Explicação da unidade no arquivo CSS. |
| Flexbox | Organização dos elementos da navegação. |
| Item ativo | Utilização da classe `.ativo`. |
| Menu dropdown | Submenu de navegação com interação por hover e foco. |
| Menu sticky | Navegação com `position: sticky`. |
| Menu hambúrguer | Estrutura responsiva com checkbox e ícone. |
| CSS Grid | Organização das categorias de produtos. |
| Pseudo-classe estrutural | Utilização de `:nth-child()`. |
| Efeito de transformação | Utilização de `transform` ao passar o mouse. |
| Responsividade | Media queries para diferentes tamanhos de tela. |

### 2.4 – JavaScript

| Requisito | Implementação no projeto |
|---|---|
| Array de objetos | Lista com cinco produtos iniciais. |
| Propriedades dos objetos | Nome, preço, estoque, categoria e favorito. |
| Estrutura condicional | Utilização de `if`, `else if` e `else`. |
| Estrutura switch | Formatação das categorias com `switch`. |
| Laço for | Utilização de `for...of` para percorrer produtos. |
| Acumulador | Soma das quantidades em estoque. |
| Laço while | Percurso dos produtos para encontrar o maior preço. |
| Funções | Funções de cálculo, classificação e atualização. |
| Função de processamento | Cálculo do resumo dos produtos. |
| Função de classificação | Classificação dos preços e estoques. |
| Declaração de variáveis | Utilização de `const` e `let`. |
| Conversão de valores | Utilização de `Number()`. |
| Retorno de funções | Utilização de `return`. |
| Métodos de arrays | Utilização de `map()`, `filter()` e `reduce()`. |
| Manipulação do DOM | Criação e atualização de elementos HTML. |
| createElement | Criação dinâmica dos itens de produtos. |
| textContent | Inserção de textos nos elementos. |
| Classes CSS pelo JavaScript | Utilização de `classList.add()`. |
| Eventos de clique | Favoritar produtos e filtrar estoque. |
| Evento de busca | Atualização da lista durante a pesquisa. |
| Evento de formulário | Cadastro de novos produtos. |
| Delegação de eventos | Controle dos botões de favoritos na lista. |
| Atualização dinâmica | Exibição do resumo dos produtos na página. |
| Segurança na inserção de texto | Utilização de `textContent` em vez de `innerHTML` para os dados dos usuários. |
| Conexão com HTML | Arquivo JavaScript conectado com `defer`. |
