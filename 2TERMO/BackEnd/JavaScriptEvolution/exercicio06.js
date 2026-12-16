const readline = require('readline-sync');
const compra = readline.questionFloat("Valor da compra: R$ ");
let percentualDesconto = 0;


if (compra >= 500) {
    percentualDesconto = 0.15;
} else if (compra >= 300) {
    percentualDesconto = 0.10;
} else if (compra >= 100) {
    percentualDesconto = 0.05;
}


const valorDesconto = compra * percentualDesconto;
const total = compra - valorDesconto;

console.log(`Compra: R$ ${compra.toFixed(2)} | Desconto: R$ ${valorDesconto.toFixed(2)}`);
console.log(`Desconto: R$ ${valorDesconto.toFixed(2)}`);
console.log(`Total: R$ ${total.toFixed(2)}`);