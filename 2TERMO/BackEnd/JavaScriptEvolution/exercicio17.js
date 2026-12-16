const readline = require('readline-sync');
const fs = require('fs');
const path = require('path');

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

let opcao;
while (opcao !== 0) {
    console.log("\n1 - Cadastrar | 0 - Sair");
    opcao = readline.questionInt("Escolha uma opcao: ");

    if (opcao === 1) {
        cadastrarProduto();
    } else if (opcao !== 0) {
        console.log("Opcao invalida.");
    }
}

const caminhoArquivo = path.join(__dirname, 'produtos.json');
const produtosJson = JSON.stringify(produtos, null, 2);
fs.writeFileSync(caminhoArquivo, produtosJson, 'utf8');

console.log("Programa encerrado.");
