
const medicoes = [19.90, 20.15, 20.30, 19.75, 20.00];

let aprovadas = 0;
let reprovadas = 0;

for (let i = 0; i < medicoes.length; i++) {
    const valor = medicoes[i];
    if (valor >= 19.80 && valor <= 20.20) {
        console.log(`Medição ${valor.toFixed(2)}: APROVADA`);
        aprovadas++;
    } else {
        console.log(`Medição ${valor.toFixed(2)}: REPROVADA`);
        reprovadas++;
    }
}

console.log(`Total de aprovadas: ${aprovadas}`);
console.log(`Total de reprovadas: ${reprovadas}`);
