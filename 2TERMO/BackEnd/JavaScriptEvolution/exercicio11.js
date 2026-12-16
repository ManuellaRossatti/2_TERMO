const readline = require('readline-sync');
const notas = [];

for (let i = 0; i < 5; i++) {
	notas.push(readline.questionFloat(`Digite a nota do aluno ${i + 1}: `));
}
function maiorNota(notas) {
	let maior = notas[0];
	for (let i = 1; i < notas.length; i++) {
		if (notas[i] > maior) {
			maior = notas[i];
		}
	}
	return maior;
}
function menorNota(notas) {
	let menor = notas[0];
	for (let i = 1; i < notas.length; i++) {
		if (notas[i] < menor) {
			menor = notas[i];
		}
	}
	return menor;
}
function calcularMedia(notas) {
	let soma = 0;
	for (let i = 0; i < notas.length; i++) {
		soma += notas[i];
	}
	return notas.length > 0 ? soma / notas.length : 0;
}
function contarNotas(notas) {
	let iguaisOuSuperiores = 0;
	let inferiores = 0;
	for (let i = 0; i < notas.length; i++) {
		if (notas[i] >= 70) {
			iguaisOuSuperiores++;
		} else {
			inferiores++;
		}
	}
	return {
		iguaisOuSuperiores,
		inferiores
	};
}

const contagem = contarNotas(notas);
const media = calcularMedia(notas).toFixed(0);
console.log(`Maior: ${maiorNota(notas)} | Menor: ${menorNota(notas)}`);
console.log(`Media: ${media} | >= 70: ${contagem.iguaisOuSuperiores} | Abaixo de 70: ${contagem.inferiores}`);