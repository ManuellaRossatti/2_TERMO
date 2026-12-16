const readline = require('readline-sync');
const produtos = [];
let proximoId = 1;

function cadastrarProduto() {
    const nome = readline.question("Nome do produto: ");
    const preco = readline.questionFloat("Preco: ");
    const quantidade = readline.questionInt("Quantidade: ");

    const produto = {
        id: proximoId,
        nome: nome,
        preco: preco,
        quantidade: quantidade
    };
    produtos.push(produto);
    proximoId++;
    console.log("Produto cadastrado.");
}
function listarProdutos() {
    if (produtos.length === 0) {
        console.log("Nenhum produto cadastrado.");
        return;
    }
    for (let i = 0; i < produtos.length; i++) {
        const produto = produtos[i];
        console.log(`ID: ${produto.id} | Nome: ${produto.nome} | Preco: R$ ${produto.preco.toFixed(2)} | Quantidade: ${produto.quantidade}`);
    }
}

let opcao;
while (opcao !== 0) {
    console.log("\n1 - Cadastrar | 2 - Listar | 0 - Sair");
    opcao = readline.questionInt("Escolha uma opcao: ");

    if (opcao === 1) {
        cadastrarProduto();
    } else if (opcao === 2) {
        listarProdutos();   
    } else if (opcao !== 0) {
        console.log("Opcao invalida.");
    }
}

console.log("Programa encerrado.");
