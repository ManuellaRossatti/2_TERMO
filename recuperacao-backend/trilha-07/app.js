const fs = require('fs');
const readline = require('readline-sync');
const arquivo = 'estoque.json';

function carregarDados() {
  try {
    if (!fs.existsSync(arquivo)) fs.writeFileSync(arquivo, '[]', 'utf8');
    return JSON.parse(fs.readFileSync(arquivo, 'utf8'));
  } catch (erro) {
    console.log('Erro ao ler o arquivo estoque.json.');
    process.exit();
  }
}

function salvarDados(estoque) {
  fs.writeFileSync(arquivo, JSON.stringify(estoque, null, 2), 'utf8');
}

function novoId(estoque) {
  let maior = 0;
  for (let i = 0; i < estoque.length; i++) {
    if (estoque[i].id > maior) maior = estoque[i].id;
  }
  return maior + 1;
}

function buscarIndice(estoque, id) {
  for (let i = 0; i < estoque.length; i++) {
    if (estoque[i].id === id) return i;
  }
  return -1;
}

function cadastrarMaterial(estoque) {
  const nome = readline.question('Nome: ').trim();
  const categoria = readline.question('Categoria: ').trim();
  const qtdTexto = readline.question('Quantidade: ').trim();
  const valorTexto = readline.question('Valor unitario: ').trim();
  const quantidade = Number(qtdTexto);
  const valor = Number(valorTexto);
  if (nome === '' || categoria === '') {
    console.log('Nome ou categoria vazios.');
  } else if (qtdTexto === '' || !Number.isInteger(quantidade) || quantidade < 0) {
    console.log('Quantidade invalida.');
  } else if (valorTexto === '' || !Number.isFinite(valor) || valor < 0) {
    console.log('Valor invalido.');
  } else {
    estoque.push({
      id: novoId(estoque),
      nome: nome,
      categoria: categoria,
      quantidade: quantidade,
      valorUnitario: valor
    });
    salvarDados(estoque);
    console.log('Material cadastrado.');
  }
}

function listarMateriais(estoque) {
  if (estoque.length === 0) return console.log('Nenhum material cadastrado.');
  let totalGeral = 0;
  for (let i = 0; i < estoque.length; i++) {
    const item = estoque[i];
    const total = item.quantidade * item.valorUnitario;
    totalGeral = totalGeral + total;
    console.log('ID: ' + item.id + ', Nome: ' + item.nome + ', Categoria: ' + item.categoria + ', Quantidade: ' + item.quantidade + ', Valor unitario: R$ ' + item.valorUnitario.toFixed(2) + ', Total: R$ ' + total.toFixed(2));
  }
  console.log('Valor total: R$ ' + totalGeral.toFixed(2));
}

function consultarMaterial(estoque) {
  const texto = readline.question('Digite o ID: ').trim();
  const id = Number(texto);
  const indice = buscarIndice(estoque, id);
  if (texto === '' || !Number.isInteger(id)) {
    console.log('ID invalido.');
  } else if (indice === -1) {
    console.log('Material nao encontrado.');
  } else {
    const item = estoque[indice];
    console.log('ID: ' + item.id + '\nNome: ' + item.nome + '\nCategoria: ' + item.categoria + '\nQuantidade: ' + item.quantidade + '\nValor unitario: R$ ' + item.valorUnitario.toFixed(2));
  }
}

function atualizarMaterial(estoque) {
  const texto = readline.question('Digite o ID: ').trim();
  const id = Number(texto);
  const indice = buscarIndice(estoque, id);
  if (texto === '' || !Number.isInteger(id)) return console.log('ID invalido.');
  if (indice === -1) return console.log('Material nao encontrado.');
  const item = estoque[indice];
  const qtdTexto = readline.question('Nova quantidade: ').trim();
  const valorTexto = readline.question('Novo valor unitario: ').trim();
  if (qtdTexto !== '') {
    const quantidade = Number(qtdTexto);
    if (!Number.isInteger(quantidade) || quantidade < 0) return console.log('Quantidade invalida.');
    item.quantidade = quantidade;
  }
  if (valorTexto !== '') {
    const valor = Number(valorTexto);
    if (!Number.isFinite(valor) || valor < 0) return console.log('Valor invalido.');
    item.valorUnitario = valor;
  }
  salvarDados(estoque);
  console.log('Material atualizado.');
}

function excluirMaterial(estoque) {
  const texto = readline.question('Digite o ID: ').trim();
  const id = Number(texto);
  const indice = buscarIndice(estoque, id);
  if (texto === '' || !Number.isInteger(id)) return console.log('ID invalido.');
  if (indice === -1) return console.log('Material nao encontrado.');
  const confirmacao = readline.question('Excluir ' + estoque[indice].nome + '? S/N: ').trim().toUpperCase();
  if (confirmacao === 'S') {
    const novaLista = [];
    for (let i = 0; i < estoque.length; i++) {
      if (i !== indice) novaLista.push(estoque[i]);
    }
    estoque.length = 0;
    for (let i = 0; i < novaLista.length; i++) {
      estoque.push(novaLista[i]);
    }
    salvarDados(estoque);
    console.log('Material excluido.');
  } else {
    console.log('Exclusao cancelada.');
  }
}

function iniciar() {
  const estoque = carregarDados();
  let opcao = -1;
  while (opcao !== 0) {
    console.log('\nESTOQUE DA MANUTENCAO\n1 - Cadastrar material\n2 - Listar materiais\n3 - Consultar material\n4 - Atualizar material\n5 - Excluir material\n0 - Sair');
    const entrada = readline.question('Escolha uma opcao: ').trim();
    opcao = Number(entrada);

    if (entrada === '' || !Number.isInteger(opcao)) {
      console.log('Opcao invalida.');
      opcao = -1;
    } else if (opcao === 1) cadastrarMaterial(estoque);
    else if (opcao === 2) listarMateriais(estoque);
    else if (opcao === 3) consultarMaterial(estoque);
    else if (opcao === 4) atualizarMaterial(estoque);
    else if (opcao === 5) excluirMaterial(estoque);
    else if (opcao === 0) console.log('Encerrando o sistema.');
    else console.log('Opcao inexistente.');
  }
}

iniciar();