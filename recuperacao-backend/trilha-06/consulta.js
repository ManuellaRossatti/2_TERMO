const fs = require('fs');
function buscarPorId(lista, id) {
  for (let i = 0; i < lista.length; i++) {
    if (lista[i].id === id) {
      return lista[i];
    }
  }
  return null;
}

try {
  const texto = fs.readFileSync('estoque.json', 'utf8');
  const estoque = JSON.parse(texto);

  console.log('LISTAGEM COMPLETA DO ESTOQUE');
  for (let i = 0; i < estoque.length; i++) {
    console.log('ID: ' + estoque[i].id + ' - ' + estoque[i].nome + ' - Qtd: ' + estoque[i].quantidade);
  }
  console.log('Total de registros: ' + estoque.length);

  console.log('\nCONSULTA POR ID');
  const buscaExistente = buscarPorId(estoque, 2);
  if (buscaExistente !== null) {
    console.log('Encontrado: ' + buscaExistente.nome + ' (Qtd: ' + buscaExistente.quantidade + ')');
  } else {
    console.log('ID 2 nao encontrado.');
  }

  const buscaInexistente = buscarPorId(estoque, 99);
  if (buscaInexistente !== null) {
    console.log('Encontrado: ' + buscaInexistente.nome);
  } else {
    console.log('ID 99 nao encontrado.');
  }
} catch (erro) {
  console.log('Arquivo estoque.json nao encontrado ou invalido. Execute primeiro o cadastro.js.');
}
