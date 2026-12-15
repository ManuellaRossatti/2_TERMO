const fs = require('fs');

const produtosParaCadastrar = [
  { nome: 'Parafuso', quantidade: 50 },
  { nome: 'Porca', quantidade: 100 },
  { nome: 'Arruela', quantidade: 80 },
  { nome: 'Prego', quantidade: 200 }
];

let estoque = [];
try {
  const texto = fs.readFileSync('estoque.json', 'utf8');
  estoque = JSON.parse(texto);
} catch (erro) {
  estoque = [];
}

// Calcula o proximo ID incremental
let proximoId = 1;
for (let i = 0; i < estoque.length; i++) {
  if (estoque[i].id >= proximoId) {
    proximoId = estoque[i].id + 1;
  }
}

for (let i = 0; i < produtosParaCadastrar.length; i++) {
  const item = produtosParaCadastrar[i];

  if (item.nome === '' || item.quantidade < 0 || item.quantidade % 1 !== 0) {
    console.log('Dados invalidos para o produto: ' + item.nome);
  } else {
    estoque.push({
      id: proximoId,
      nome: item.nome,
      quantidade: item.quantidade
    });
    proximoId++;
  }
}

fs.writeFileSync('estoque.json', JSON.stringify(estoque, null, 2), 'utf8');
console.log('Produtos gravados com sucesso! Total no estoque: ' + estoque.length);
