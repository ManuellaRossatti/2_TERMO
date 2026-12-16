const readline = require('readline-sync');
const nome = readline.question("Nome: ");
const media = readline.questionFloat("Media: ");

if (media >= 70 && media <= 100) {
    console.log(`O aluno(a) ${nome} foi aprovado(a) com media: ${media.toFixed(2)}`);
}
else if (media >= 50 && media < 70) {
    console.log(`O aluno(a) ${nome} esta de recuperacao com media: ${media.toFixed(2)}`);
}
else if (media > 100) {
    console.log(`O aluno(a) ${nome} digitou uma media invalida: ${media.toFixed(2)}`);
}
else {
    console.log(`O aluno(a) ${nome} foi reprovado(a) com media: ${media.toFixed(2)}`);
}
