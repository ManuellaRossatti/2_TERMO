const fs = require('fs');

const texto = fs.readFileSync('pecas.json', 'utf8');
const pecas = JSON.parse(texto);

console.log('Total: ' + pecas.length);
for (const peca of pecas) {
  console.log(peca.id + ' - ' + peca.nome + ' - Qtd: ' + peca.quantidade);
}
