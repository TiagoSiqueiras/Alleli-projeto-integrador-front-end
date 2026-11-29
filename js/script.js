/*
TEMA: Loja Alelli - Moda Feminina
ENTRADA: Preço de referência.
PROCESSAMENTO: Classificar preços e analisar estoque.
SAÍDA: Mostrar resultados e resumo na página.

PSEUDOCÓDIGO:
1. Criar uma lista de produtos.
2. Pedir um preço de referência.
3. Validar o valor informado.
4. Classificar os preços e o estoque.
5. Identificar as categorias.
6. Calcular o valor total do estoque.
7. Mostrar os resultados na página.
*/

// Lista de produtos
const produtos = [
    { nome: "Vestido Midi", preco: 159.90, estoque: 10, categoria: "vestido" },
    { nome: "Calça Pantalona", preco: 189.90, estoque: 3, categoria: "calca" },
    { nome: "Blusa Básica", preco: 89.90, estoque: 0, categoria: "blusa" },
    { nome: "Saia Longa", preco: 129.90, estoque: 7, categoria: "vestido" },
    { nome: "Camisa Social", preco: 149.90, estoque: 15, categoria: "blusa" }
];
function calcularEstoque(produto, fator = 1) {
    return produto.preco * produto.estoque * fator;
}
function classificarPreco(preco, limite) {
    if (preco < limite * 0.8) {
        return { rotulo: "Abaixo do limite", classe: "abaixo" };
    } else if (preco <= limite) {
        return { rotulo: "Dentro do limite", classe: "dentro" };
    } else {
        return { rotulo: "Acima do limite", classe: "acima" };
    }
}
function classificarEstoque(estoque) {
    if (estoque === 0) {
        return { rotulo: "Esgotado", classe: "esgotado" };
    } else if (estoque < 5) {
        return { rotulo: "Estoque baixo", classe: "baixo" };
    } else {
        return { rotulo: "Disponível", classe: "disponivel" };
    }
}

console.log(calcularEstoque(produtos[0]));
console.log(calcularEstoque(produtos[1], 0.9));

console.log(classificarPreco(89.90, 150));
console.log(classificarPreco(150, 150));
console.log(classificarPreco(189.90, 150));

console.log(classificarEstoque(0));
console.log(classificarEstoque(3));
console.log(classificarEstoque(10));

const entrada = prompt("Digite um preço de referência entre 1 e 20:");

if (entrada === null || entrada.trim() === "") {
    console.log("Operação cancelada ou valor vazio.");
} else {
    const limite = Number(entrada);

    if (!Number.isFinite(limite) || limite < 1 || limite > 20) {
        console.log("Valor inválido.");
    } else {
        const produtosAnalisados = produtos.map(produto => {
            const classificacao = classificarPreco(produto.preco, limite);
            const estoqueClassificado = classificarEstoque(produto.estoque);

            let categoria;

            switch (produto.categoria) {
                case "vestido":
                    categoria = "Vestidos e Saias";
                    break;
                case "blusa":
                    categoria = "Blusas e Camisas";
                    break;
                case "calca":
                    categoria = "Calças e Alfaiataria";
                    break;
                default:
                    categoria = "Outros";
                    break;
            }

            return {
                ...produto,
                valorTotal: calcularEstoque(produto),
                classificacao: classificacao.rotulo,
                classe: classificacao.classe,
                situacao: estoqueClassificado.rotulo,
                classeEstoque: estoqueClassificado.classe,
                categoria: categoria
            };
        });
        const produtosBaixos = produtosAnalisados.filter(
            produto => produto.estoque < 5
        );
        const valorTotal = produtosAnalisados.reduce(
            (total, produto) => total + produto.valorTotal,
            0
        );
        const somaPrecos = produtosAnalisados.reduce(
            (total, produto) => total + produto.preco,
            0
        );
        const media = somaPrecos / produtosAnalisados.length;
        const areaResultado = document.querySelector("#resultado");

        if (areaResultado !== null) {

            function criarCard(produto) {
                const card = document.createElement("article");
                const nome = document.createElement("h3");
                const preco = document.createElement("p");
                const estoque = document.createElement("p");
                const valor = document.createElement("p");
                const classificacao = document.createElement("p");
                const categoria = document.createElement("p");

                card.classList.add("produto-analise");
                card.classList.add(produto.classe);
                card.classList.add(produto.classeEstoque);

                nome.textContent = produto.nome;
                preco.textContent = `Preço: R$ ${produto.preco.toFixed(2)}`;
                estoque.textContent = `Estoque: ${produto.estoque} unidades`;
                valor.textContent = `Valor em estoque: R$ ${produto.valorTotal.toFixed(2)}`;
                classificacao.textContent = `Preço: ${produto.classificacao}`;
                categoria.textContent = `Categoria: ${produto.categoria} | ${produto.situacao}`;

                card.append(nome, preco, estoque, valor, classificacao, categoria);

                return card;
            }
            produtosAnalisados.forEach(produto => {
                areaResultado.append(criarCard(produto));
            });
            const resumo = document.createElement("p");

            resumo.textContent =
                `Preço de referência: R$ ${limite.toFixed(2)} | ` +
                `Preço médio: R$ ${media.toFixed(2)} | ` +
                `Valor total em estoque: R$ ${valorTotal.toFixed(2)} | ` +
                `Produtos com estoque baixo ou esgotado: ${produtosBaixos.length}`;

            resumo.classList.add("resumo-estoque");
            areaResultado.append(resumo);
        } else {
            console.error("Área de resultado não encontrada.");
        }
        console.table(produtosAnalisados);
    }
}
