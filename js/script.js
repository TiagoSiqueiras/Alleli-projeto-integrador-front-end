/*
TEMA: Loja Alelli - Moda Feminina
ENTRADA: Quantidade mínima de estoque.
PROCESSAMENTO: Classificar os produtos e calcular o estoque.
SAÍDA: Relatório com classificação e resumo.

PSEUDOCÓDIGO:
1. Criar uma lista de produtos.
2. Pedir uma quantidade mínima ao usuário.
3. Validar o valor informado.
4. Classificar os produtos pelo estoque.
5. Identificar a categoria de cada produto.
6. Calcular o total e o maior estoque.
7. Permitir consultas até digitar sair.
8. Mostrar o relatório final.
*/

const produtos = [
    { nome: "Vestido Midi", estoque: 10, categoria: "vestido" },
    { nome: "Calça Pantalona", estoque: 3, categoria: "calca" },
    { nome: "Blusa Básica", estoque: 0, categoria: "blusa" },
    { nome: "Saia Longa", estoque: 7, categoria: "vestido" },
    { nome: "Camisa Social", estoque: 15, categoria: "blusa" }
];

const entrada = prompt("Digite a quantidade mínima de estoque (1 a 20):");

if (entrada === null || entrada.trim() === "") {
    console.log("Operação cancelada ou entrada vazia.");
} else {

    const limite = Number(entrada);

    if (!Number.isFinite(limite) || limite < 1 || limite > 20) {
        console.log("Valor inválido! Digite um número entre 1 e 20.");

    } else {

        let quantidade = 0;
        let totalEstoque = 0;
        let maiorEstoque = 0;

        const relatorio = [];

        for (const produto of produtos) {

            let classificacao;

            if (produto.estoque === 0) {
                classificacao = "Esgotado";
            } else if (produto.estoque < limite) {
                classificacao = "Baixo";
            } else {
                classificacao = "Normal";
            }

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

            quantidade++;
            totalEstoque += produto.estoque;

            if (produto.estoque > maiorEstoque) {
                maiorEstoque = produto.estoque;
            }

            relatorio.push({
                nome: produto.nome,
                estoque: produto.estoque,
                classificacao: classificacao,
                categoria: categoria
            });
        }

        console.log("RELATÓRIO ALELLI");
        console.log(`Quantidade de produtos: ${quantidade}`);
        console.log(`Total em estoque: ${totalEstoque}`);
        console.log(`Maior estoque: ${maiorEstoque}`);

        console.table(relatorio);

        let comando = "";

        while (comando !== "sair") {

            comando = prompt("Digite o nome de um produto ou 'sair':");

            if (comando === null) {
                comando = "sair";
            } else {
                comando = comando.trim().toLowerCase();

                if (comando !== "sair") {

                    const encontrado = produtos.find(
                        produto => produto.nome.toLowerCase() === comando
                    );

                    if (encontrado !== undefined) {
                        console.log(
                            `${encontrado.nome}: ${encontrado.estoque} unidades em estoque.`
                        );
                    } else {
                        console.log("Produto não encontrado.");
                    }
                }
            }
        }

        console.log("Análise finalizada");
    }
}
