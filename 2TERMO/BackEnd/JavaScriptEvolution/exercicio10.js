const readline = require('readline-sync');

const alunos = [];

for (let i = 0; i < 5; i++) {
	alunos.push(readline.question(`Digite o nome do aluno ${i + 1}: `));
}

for (let i = 0; i < alunos.length; i++) {
	console.log(`${i + 1} - ${alunos[i]}`);
}

console.log(`Total: ${alunos.length}`);
