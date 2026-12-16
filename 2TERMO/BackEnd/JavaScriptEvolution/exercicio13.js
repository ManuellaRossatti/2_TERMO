const readline = require("readline-sync");
const nome = readline.question("Nome: ");
const preco = readline.questionFloat("Preco: ");
const quantidade = readline.questionInt("Quantidade: ");

const produto = {
    id: 1,
    nome: nome,
    preco: preco,
    quantidade: quantidade
};
const valorEstoque = produto.preco * produto.quantidade;

console.log(produto);
console.log(`Valor em estoque: R$ ${valorEstoque.toFixed(2)}`);
