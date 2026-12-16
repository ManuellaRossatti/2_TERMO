const readline = require('readline-sync');
const produtos = [];

function adicionarProduto() {
    const nome = readline.question("Digite o nome do produto: ");
    produtos.push(nome);
    console.log("Produto adicionado.");
}
function listarProdutos() {
    if (produtos.length === 0) {
        console.log("Nenhum produto cadastrado.");
        return;
    }
    console.log("Lista de produtos:");
    for (let i = 0; i < produtos.length; i++) {
        console.log(`${i + 1} - ${produtos[i]}`);
    }
}
function pesquisarProduto() {
    const nome = readline.question("Digite o nome do produto: ");
    let encontrado = false;
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].toLowerCase() === nome.toLowerCase()) {
            console.log(`Produto encontrado: ${produtos[i]}`);
            encontrado = true;
            break;
        }
    }
    if (!encontrado) {
        console.log("Produto nao encontrado.");
    }
}
let opcao;
while (opcao !== 0) {
    console.log("\n1 - Adicionar | 2 - Listar | 3 - Pesquisar | 0 - Sair");
    opcao = readline.questionInt("Escolha uma opcao: ");

    if (opcao === 1) {
        adicionarProduto();
    } else if (opcao === 2) {
        listarProdutos();
    } else if (opcao === 3) {
        pesquisarProduto();
    } else if (opcao !== 0) {
        console.log("Opcao invalida.");
    }
}
console.log("Programa encerrado.");