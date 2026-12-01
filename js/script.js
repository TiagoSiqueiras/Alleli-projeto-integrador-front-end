/*
TEMA: Loja Alelli - Moda Feminina
ENTRADA: Preço de referência e novos produtos.
PROCESSAMENTO: Classificar preços e estoque.
SAÍDA: Mostrar produtos, filtros e resumo na página.

PSEUDOCÓDIGO:
1. Criar a lista de produtos.
2. Classificar preços e estoque.
3. Criar os elementos da lista.
4. Permitir buscar e filtrar produtos.
5. Permitir marcar favoritos.
6. Adicionar novos produtos.
7. Atualizar o resumo na página.
*/
const produtos = [
    { id: 1, nome: "Vestido Midi", preco: 159.90, estoque: 10, categoria: "vestido", favorito: false },
    { id: 2, nome: "Calça Pantalona", preco: 189.90, estoque: 3, categoria: "calca", favorito: false },
    { id: 3, nome: "Blusa Básica", preco: 89.90, estoque: 0, categoria: "blusa", favorito: false },
    { id: 4, nome: "Saia Longa", preco: 129.90, estoque: 7, categoria: "vestido", favorito: false },
    { id: 5, nome: "Camisa Social", preco: 149.90, estoque: 15, categoria: "blusa", favorito: false }
];

let proximoId = 6;
let filtroAtivo = false;

const lista = document.querySelector("#lista");
const busca = document.querySelector("#busca");
const botaoFiltro = document.querySelector("#botaoFiltro");
const resumo = document.querySelector("#resumo");
const formulario = document.querySelector("#formProduto");

const entrada = prompt("Digite um preço de referência entre 1 e 50:");
const valorEntrada = Number(entrada);

const limite = entrada !== null && entrada.trim() !== "" &&
    Number.isFinite(valorEntrada) && valorEntrada >= 1 && valorEntrada <= 50
    ? valorEntrada : 20;

function calcularEstoque(produto, fator = 1) {
    return produto.preco * produto.estoque * fator;
}

function classificarPreco(preco) {
    if (preco < limite * 0.8) {
        return { texto: "Abaixo do limite", classe: "abaixo" };
    } else if (preco <= limite) {
        return { texto: "Dentro do limite", classe: "dentro" };
    } else {
        return { texto: "Acima do limite", classe: "acima" };
    }
}

function classificarEstoque(estoque) {
    if (estoque === 0) {
        return { texto: "Esgotado", classe: "esgotado" };
    } else if (estoque < 5) {
        return { texto: "Estoque baixo", classe: "baixo" };
    } else {
        return { texto: "Disponível", classe: "disponivel" };
    }
}

function criarItem(produto) {
    const item = document.createElement("li");
    const nome = document.createElement("h3");
    const info = document.createElement("p");
    const botao = document.createElement("button");

    const preco = classificarPreco(produto.preco);
    const estoque = classificarEstoque(produto.estoque);

    item.classList.add("produto-analise", preco.classe, estoque.classe);
    item.dataset.id = String(produto.id);

    nome.textContent = produto.nome;

    info.textContent =
        `Preço: R$ ${produto.preco.toFixed(2)} | ` +
        `${preco.texto} | Estoque: ${produto.estoque} - ${estoque.texto}`;

    botao.type = "button";
    botao.dataset.acao = "favorito";
    botao.dataset.id = String(produto.id);
    botao.setAttribute("aria-pressed", String(produto.favorito));
    botao.textContent = produto.favorito ? "★ Favorito" : "☆ Favoritar";

    item.append(nome, info, botao);

    return item;
}

function calcularResumo(itens) {
    return itens.reduce((total, produto) => {
        total.quantidade++;
        total.soma += produto.preco;
        total.estoque += calcularEstoque(produto);

        if (produto.estoque < 5) {
            total.baixos++;
        }

        return total;
    }, { quantidade: 0, soma: 0, estoque: 0, baixos: 0 });
}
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
    const media = dados.quantidade > 0 ? dados.soma / dados.quantidade : 0;

    resumo.textContent =
        `Produtos: ${dados.quantidade} | ` +
        `Preço médio: R$ ${media.toFixed(2)} | ` +
        `Valor em estoque: R$ ${dados.estoque.toFixed(2)} | ` +
        `Estoque baixo ou esgotado: ${dados.baixos}`;
}

function ouvirLista(evento) {
    const botao = evento.target.closest("button[data-acao]");

    if (!botao || !lista.contains(botao)) return;

    const produto = produtos.find(p => p.id === Number(botao.dataset.id));

    if (produto) {
        produto.favorito = !produto.favorito;
        desenhar();
    }
}
function iniciar() {
    if (!lista || !busca || !botaoFiltro || !resumo || !formulario) {
        console.error("Elemento do HTML não encontrado.");
        return;
    }

    lista.addEventListener("click", ouvirLista);
    busca.addEventListener("input", desenhar);

    botaoFiltro.addEventListener("click", () => {
        filtroAtivo = !filtroAtivo;

        botaoFiltro.setAttribute("aria-pressed", String(filtroAtivo));
        botaoFiltro.textContent = filtroAtivo
            ? "Mostrar todos"
            : "Mostrar estoque baixo";

        desenhar();
    });

    formulario.addEventListener("submit", evento => {
        evento.preventDefault();

        const nome = document.querySelector("#nomeProduto").value.trim();
        const preco = Number(document.querySelector("#precoProduto").value);
        const estoque = Number(document.querySelector("#estoqueProduto").value);
        const categoria = document.querySelector("#categoriaProduto").value;

        if (nome === "" || !Number.isFinite(preco) || preco <= 0 ||
            !Number.isInteger(estoque) || estoque < 0) {
            alert("Preencha os dados corretamente.");
            return;
        }
        produtos.push({
            id: proximoId++,
            nome,
            preco,
            estoque,
            categoria,
            favorito: false
        });
        formulario.reset();
        desenhar();
    });
    desenhar();
}
iniciar();
