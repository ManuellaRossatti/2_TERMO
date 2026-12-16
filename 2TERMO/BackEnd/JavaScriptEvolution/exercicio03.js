const readline = require('readline-sync');
const nome_produto = readline.question("Nome: ");
const preco_unitario = readline.questionFloat("Preco unitario: ");
const quantidade = readline.questionInt("Quantidade: ");

const total = preco_unitario * quantidade;

console.log(`O ${nome_produto} custa R$ ${preco_unitario.toFixed(2)} e a quantidade é ${quantidade}. O total da compra é: R$ ${total.toFixed(2)}`);