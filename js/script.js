/*
TEMA: Loja Alelli - Moda Feminina
ENTRADA: Produtos cadastrados, busca, filtro e novos produtos.
PROCESSAMENTO: Classificar preços e estoque e calcular os valores.
SAÍDA: Exibir produtos, favoritos e resumo na página.

PSEUDOCÓDIGO:
1. Criar os produtos iniciais.
2. Classificar preço e estoque.
3. Mostrar os produtos na página.
4. Buscar e filtrar os produtos.
5. Marcar produtos favoritos.
6. Adicionar novos produtos.
7. Calcular e mostrar o resumo.
*/

// Lista de produtos

const produtos = [
    { id: 1, nome: "Vestido Midi", preco: 159.90, estoque: 10, categoria: "vestido", favorito: false },
    { id: 2, nome: "Calça Pantalona", preco: 189.90, estoque: 3, categoria: "calca", favorito: false },
    { id: 3, nome: "Blusa Básica", preco: 89.90, estoque: 0, categoria: "blusa", favorito: false },
    { id: 4, nome: "Saia Longa", preco: 129.90, estoque: 7, categoria: "vestido", favorito: false },
    { id: 5, nome: "Camisa Social", preco: 149.90, estoque: 15, categoria: "blusa", favorito: false }
];

let proximoId = 6;
let filtroAtivo = false;

// Elementos do HTML

const lista = document.querySelector("#lista");
const busca = document.querySelector("#busca");
const botaoFiltro = document.querySelector("#botaoFiltro");
const resumo = document.querySelector("#resumo");
const formulario = document.querySelector("#formProduto");

// Preço de referência

const entradaLimite = "50";
const limite = Number(entradaLimite);

// Calcula o valor total em estoque

function calcularValorEstoque(produto) {
    return produto.preco * produto.estoque;
}

// Classifica o preço

function classificarPreco(preco) {

    if (preco < limite * 0.8) {
        return { texto: "Abaixo do limite", classe: "abaixo" };

    } else if (preco <= limite) {
        return { texto: "Dentro do limite", classe: "dentro" };

    } else {
        return { texto: "Acima do limite", classe: "acima" };
    }
}

// Classifica o estoque

function classificarEstoque(quantidade) {

    if (quantidade === 0) {
        return { texto: "Esgotado", classe: "esgotado" };

    } else if (quantidade < 5) {
        return { texto: "Estoque baixo", classe: "baixo" };

    } else {
        return { texto: "Disponível", classe: "disponivel" };
    }
}

// Formata o nome da categoria usando switch

function formatarCategoria(categoria) {

    switch (categoria) {

        case "vestido":
            return "Vestidos e Saias";

        case "blusa":
            return "Blusas e Camisas";

        case "calca":
            return "Calças e Alfaiataria";

        default:
            return "Outros";
    }
}

// Cria um produto na lista

function criarItem(produto) {

    const item = document.createElement("li");
    const nome = document.createElement("h3");
    const info = document.createElement("p");
    const categoria = document.createElement("p");
    const botao = document.createElement("button");
    const preco = classificarPreco(produto.preco);
    const estoque = classificarEstoque(produto.estoque);

    item.classList.add("produto-analise", preco.classe, estoque.classe);
    item.dataset.id = String(produto.id);

    nome.textContent = produto.nome;
    info.textContent =
        `Preço: R$ ${produto.preco.toFixed(2)} | ` +
        `${preco.texto} | Estoque: ${produto.estoque} - ${estoque.texto}`;

    categoria.textContent = `Categoria: ${formatarCategoria(produto.categoria)}`;
    botao.type = "button";
    botao.dataset.acao = "favorito";
    botao.dataset.id = String(produto.id);
    botao.setAttribute("aria-pressed", String(produto.favorito));
    botao.textContent = produto.favorito
        ? "★ Favorito"
        : "☆ Favoritar";

    item.append(nome, info, categoria, botao);

    return item;
}

// Calcula o resumo dos produtos

function calcularResumo(itens) {

    let quantidadeEstoque = 0;
    let produtosBaixos = 0;

    // Percorre os produtos e soma o estoque

    for (const produto of itens) {

        quantidadeEstoque += produto.estoque;
        if (produto.estoque < 5) {
            produtosBaixos++;
        }
    }

    // Reduce calcula os valores totais

    return itens.reduce((total, produto) => {

        total.quantidade++;
        total.somaPrecos += produto.preco;
        total.valorEstoque += calcularValorEstoque(produto);

        return total;

    }, {
        quantidade: 0,
        somaPrecos: 0,
        valorEstoque: 0,
        quantidadeEstoque: quantidadeEstoque,
        produtosBaixos: produtosBaixos
    });
}

// Atualiza a lista e o resumo

function desenhar() {

    const texto = busca.value.toLowerCase();
    const filtrados = produtos
        .map(produto => produto)
        .filter(produto =>
            produto.nome.toLowerCase().includes(texto) &&
            (!filtroAtivo || produto.estoque < 5)
        );

    lista.replaceChildren(...filtrados.map(criarItem));

    const dados = calcularResumo(filtrados);
    const media = dados.quantidade > 0
        ? dados.somaPrecos / dados.quantidade
        : 0;

    // While encontra o produto com maior preço

    let indice = 0;
    let maiorPreco = 0;

    while (indice < filtrados.length) {

        if (filtrados[indice].preco > maiorPreco) {
            maiorPreco = filtrados[indice].preco;
        }

        indice++;
    }

    resumo.textContent =
        `Produtos: ${dados.quantidade} | ` +
        `Preço médio: R$ ${media.toFixed(2)} | ` +
        `Valor em estoque: R$ ${dados.valorEstoque.toFixed(2)} | ` +
        `Unidades em estoque: ${dados.quantidadeEstoque} | ` +
        `Estoque baixo/esgotado: ${dados.produtosBaixos} | ` +
        `Maior preço: R$ ${maiorPreco.toFixed(2)}`;
}

// Marca ou desmarca favoritos

function ouvirLista(evento) {

    const botao = evento.target.closest("button[data-acao]");

    if (!botao || !lista.contains(botao)) {
        return;
    }

    const idProduto = Number(botao.dataset.id);
    const produto = produtos.find(item => item.id === idProduto);

    if (produto) {

        produto.favorito = !produto.favorito;

        desenhar();
    }
}

// Ativa ou desativa o filtro de estoque

function alternarFiltro() {

    filtroAtivo = !filtroAtivo;

    botaoFiltro.setAttribute("aria-pressed", String(filtroAtivo));
    botaoFiltro.textContent = filtroAtivo
        ? "Mostrar todos"
        : "Mostrar estoque baixo";

    desenhar();
}

// Adiciona um novo produto

function adicionarProduto(evento) {

    evento.preventDefault();

    const nome = document.querySelector("#nomeProduto").value.trim();
    const preco = Number(document.querySelector("#precoProduto").value);
    const estoque = Number(document.querySelector("#estoqueProduto").value);
    const categoria = document.querySelector("#categoriaProduto").value;

    if (
        nome.length < 2 ||
        !Number.isFinite(preco) ||
        preco <= 0 ||
        !Number.isInteger(estoque) ||
        estoque < 0
    ) {

        alert("Preencha os dados corretamente.");

        return;
    }

    produtos.push({
        id: proximoId,
        nome: nome,
        preco: preco,
        estoque: estoque,
        categoria: categoria,
        favorito: false
    });

    proximoId++;

    formulario.reset();

    desenhar();
}

// Inicia os eventos

function iniciar() {

    if (!lista || !busca || !botaoFiltro || !resumo || !formulario) {

        console.error("Elemento do HTML não encontrado.");

        return;
    }

    lista.addEventListener("click", ouvirLista);
    busca.addEventListener("input", desenhar);
    botaoFiltro.addEventListener("click", alternarFiltro);
    formulario.addEventListener("submit", adicionarProduto);

    desenhar();
}

iniciar();
