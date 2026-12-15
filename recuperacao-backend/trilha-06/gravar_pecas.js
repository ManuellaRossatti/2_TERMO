const fs = require('fs');

const pecas = [
  { id: 1, nome: 'Filtro de Oleo', quantidade: 15 },
  { id: 2, nome: 'Pastilha de Freio', quantidade: 8 },
  { id: 3, nome: 'Vela de Ignicao', quantidade: 24 }
];

fs.writeFileSync('pecas.json', JSON.stringify(pecas, null, 2), 'utf8');
console.log('Arquivo gravado!');
