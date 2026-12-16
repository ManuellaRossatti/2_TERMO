const readline = require('readline-sync');
const numero = readline.questionInt("Digite um numero inteiro: ");

for (let multiplicador = 1; multiplicador <= 10; multiplicador++) {
	console.log(`${numero} x ${multiplicador} = ${numero * multiplicador}`);
}
 