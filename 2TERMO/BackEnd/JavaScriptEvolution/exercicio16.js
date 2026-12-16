const readline = require('readline-sync');
const produtos = [];
let proximoId = 1;
function cadastrarProduto() {
    const nome = readline.question("Nome do produto: ");
    const preco = readline.questionFloat("Preco: ");
    const quantidade = readline.questionInt("Quantidade: ");

    const produto = {
        id: proximoId,
        nome: nome,
        preco: preco,
        quantidade: quantidade
    };
    produtos.push(produto);
    proximoId++;
    console.log("Produto cadastrado.");
}
function listarProdutos() {
    if (produtos.length === 0) {
        console.log("Nenhum produto cadastrado.");
        return;
    }
    for (let i = 0; i < produtos.length; i++) {
        const produto = produtos[i];
        console.log(`ID: ${produto.id} | Nome: ${produto.nome} | Preco: R$ ${produto.preco.toFixed(2)} | Quantidade: ${produto.quantidade}`);
    }
}
function buscarIndice(produtos, id) {
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            return i;
        }
    }
    return -1;
}
function buscarProduto() {
    const id = readline.questionInt("Digite o ID do produto: ");
    const indice = buscarIndice(produtos, id);

    if (indice !== -1) {
        const produto = produtos[indice];
        console.log(`ID: ${produto.id} | Nome: ${produto.nome} | Preco: R$ ${produto.preco.toFixed(2)} | Quantidade: ${produto.quantidade}`);
    } else {
        console.log("Produto nao encontrado.");
    }
}
function atualizarProduto() {
    const id = readline.questionInt("Digite o ID do produto: ");
    const indice = buscarIndice(produtos, id);

    if (indice === -1) {
        console.log("Produto nao encontrado.");
        return;
    }
    const produto = produtos[indice];
    console.log("\n1 - Nome | 2 - Preco | 3 - Quantidade");
    const opcaoAtualizacao = readline.questionInt("Escolha o dado para atualizar: ");

    if (opcaoAtualizacao === 1) {
        produto.nome = readline.question("Novo nome: ");
        console.log("Nome atualizado.");
    } else if (opcaoAtualizacao === 2) {
        produto.preco = readline.questionFloat("Novo preco: ");
        console.log("Preco atualizado.");
    } else if (opcaoAtualizacao === 3) {
        produto.quantidade = readline.questionInt("Nova quantidade: ");
        console.log("Quantidade atualizada.");
    } else {
        console.log("Opcao invalida.");
    }
}
function excluirProduto() {
    const id = readline.questionInt("Digite o ID do produto: ");
    const indice = buscarIndice(produtos, id);
    if (indice === -1) {
        console.log("Produto nao encontrado.");
        return;
    }
    produtos.splice(indice, 1);
    console.log("Produto excluido.");
}
let opcao;
while (opcao !== 0) {
    console.log("\n1 - Cadastrar | 2 - Listar | 3 - Buscar");
    console.log("4 - Atualizar | 5 - Excluir | 0 - Sair");
    opcao = readline.questionInt("Escolha uma opcao: ");

    if (opcao === 1) {
        cadastrarProduto();
    } else if (opcao === 2) {
        listarProdutos();
    } else if (opcao === 3) {
        buscarProduto();
    } else if (opcao === 4) {
        atualizarProduto();
    } else if (opcao === 5) {
        excluirProduto();
    } else if (opcao !== 0) {
        console.log("Opcao invalida.");
    }
}
console.log("Programa encerrado.");