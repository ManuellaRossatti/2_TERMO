const fs = require('fs');

const texto = fs.readFileSync('pecas.json', 'utf8');
const pecas = JSON.parse(texto);

for (const peca of pecas) {
  if (peca.id === 2) {
    peca.quantidade = peca.quantidade + 10;
  }
}

fs.writeFileSync('pecas.json', JSON.stringify(pecas, null, 2), 'utf8');
console.log('Estoque atualizado!');
