const readline = require('readline-sync');


const n1 = readline.questionFloat("Digite o primeiro numero: ");
const n2 = readline.questionFloat("Digite o segundo numero: ");


const soma = n1 + n2;
const subtracao = n1 - n2;
const multiplicacao = n1 * n2;


console.log(`Soma: ${soma} | Subtracao: ${subtracao}`);


if (n2 !== 0) {
    const divisao = n1 / n2;
    const resto = n1 % n2;
    console.log(`Multiplicacao: ${multiplicacao} | Divisao: ${divisao.toFixed(2)} | Resto: ${resto}`);
} else {
    console.log(`Multiplicacao: ${multiplicacao} | Divisao: Erro (divisao por zero)`);
}