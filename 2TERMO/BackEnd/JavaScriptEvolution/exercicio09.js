const readline = require('readline-sync');
function somar(a, b) {
    return a + b;
}

function subtrair(a, b) {
    return a - b;
}

function multiplicar(a, b) {
    return a * b;
}

function dividir(a, b) {
    if (b === 0) {
        return "Erro: divisao por zero";
    }
    return (a / b).toFixed(2);
}
let opcao;

while (opcao !== 5) {
    console.log("\nMenu de operacoes");
    console.log("1 - Somar");
    console.log("2 - Subtrair");
    console.log("3 - Multiplicar");
    console.log("4 - Dividir");
    console.log("5 - Sair");
    opcao = readline.questionInt("Escolha uma opcao: ");
    
if (opcao >= 1 && opcao <= 4) {
    const n1 = readline.questionFloat("Digite o primeiro numero: ");
    const n2 = readline.questionFloat("Digite o segundo numero: ");

if (opcao === 1) {
    console.log(`Resultado: ${somar(n1, n2)}`);
} else if (opcao === 2) {
    console.log(`Resultado: ${subtrair(n1, n2)}`);
} else if (opcao === 3) {
    console.log(`Resultado: ${multiplicar(n1, n2)}`);
} else {
    console.log(`Resultado: ${dividir(n1, n2)}`);
}
} else if (opcao !== 5) {
console.log("Opcao invalida.");
}
}

console.log("Programa encerrado.");