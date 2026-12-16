const readline = require('readline-sync');
const nome = readline.question("Nome: ");
const n1 = readline.questionFloat("Nota 1: ");
const n2 = readline.questionFloat("Nota 2: ");
const n3 = readline.questionFloat("Nota 3: ");
const n4 = readline.questionFloat("Nota 4: ");


const media = (n1 + n2 + n3 + n4) / 4;
console.log(`4 notas do aluno(a) ${nome}: ${n1}, ${n2}, ${n3} e ${n4}`);
console.log(`O aluno(a) ${nome} obteve a media: ${media.toFixed(2)}`);
