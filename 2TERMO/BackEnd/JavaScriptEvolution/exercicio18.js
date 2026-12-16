const readline = require('readline-sync');
const fs = require('fs');
const path = require('path');
const caminhoArquivo = path.join(__dirname, 'produtos.json');
let produtos = [];

if (!fs.existsSync(caminhoArquivo)) {
    console.log("Arquivo produtos.json nao encontrado.");
} else {
    const dadosJson = fs.readFileSync(caminhoArquivo, 'utf8');
    produtos = JSON.parse(dadosJson);
}
function listarProdutos() {
    if (produtos.length === 0) {
        console.log("Nenhum produto cadastrado.");
        return;
    }
    let totalUnidades = 0;
    let valorEstoque = 0;
    for (let i = 0; i < produtos.length; i++) {
        const produto = produtos[i];
        const valorProduto = produto.preco * produto.quantidade;

        console.log(`ID: ${produto.id} | ${produto.nome}: ${produto.quantidade} x R$ ${produto.preco.toFixed(2)} = R$ ${valorProduto.toFixed(2)}`);
        totalUnidades += produto.quantidade;
        valorEstoque += valorProduto;
    }
    console.log(`Total: ${produtos.length} registros | ${totalUnidades} unidades | R$ ${valorEstoque.toFixed(2)}`);
}
function pesquisarProduto() {
    const id = readline.questionInt("Digite o ID do produto: ");
    let encontrado = false;

    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            const produto = produtos[i];
            console.log(`ID: ${produto.id} | Nome: ${produto.nome} | Preco: R$ ${produto.preco.toFixed(2)} | Quantidade: ${produto.quantidade}`);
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
    console.log("\n1 - Listar | 2 - Pesquisar por ID | 0 - Sair");
    opcao = readline.questionInt("Escolha uma opcao: ");
    if (opcao === 1) {
        listarProdutos();
    } else if (opcao === 2) {
        pesquisarProduto();
    } else if (opcao !== 0) {
        console.log("Opcao invalida.");
    }
}