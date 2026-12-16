const form = document.getElementById('form-livro');
const listaLivros = document.getElementById('lista-livros');
const alerta = document.getElementById('mensagem');

function carregarDados() {
    try {
    return JSON.parse(localStorage.getItem('biblioteca_livros')) || [];
    } catch (e) {
    return [];
    }
}

function salvarDados(lista) {
    try {
    localStorage.setItem('biblioteca_livros', JSON.stringify(lista));
    } catch (e) {
    
    }
}

let livros = carregarDados();

function mostrarMensagem(texto, tipo) {
    alerta.textContent = texto;
    alerta.className = 'alert alert-' + (tipo === 'erro' ? 'danger' : 'success') + ' mb-3';
    setTimeout(() => {
    alerta.className = 'alert d-none mb-3';
    }, 4000);
}

function renderizarLivros() {
    listaLivros.innerHTML = '';

    if (livros.length === 0) {
    const vazio = document.createElement('p');
    vazio.className = 'col-12 text-center text-body-secondary py-4';
    vazio.textContent = 'Nenhum livro cadastrado ainda.';
    listaLivros.appendChild(vazio);
    return;
    }

    livros.forEach((livro) => {
    const coluna = document.createElement('article');
    coluna.className = 'col-12 col-md-6';

    const cartao = document.createElement('section');
    cartao.className = 'card h-100 border-0 shadow-sm';

    const corpo = document.createElement('section');
    corpo.className = 'card-body d-flex flex-column';

    const titulo = document.createElement('h3');
    titulo.className = 'h5 card-title';
    titulo.textContent = livro.TITULO;
    corpo.appendChild(titulo);

    corpo.appendChild(criarDetalhe('ID', livro.ID_LIVRO));
    corpo.appendChild(criarDetalhe('Autor', livro.AUTOR));
    corpo.appendChild(criarDetalhe('ISBN', livro.ISBN));
    corpo.appendChild(criarDetalhe('Ano', livro.ANO_PUBLICACAO || '-'));

    const rodape = document.createElement('footer');
    rodape.className = 'd-flex align-items-center justify-content-between mt-auto pt-3';

    const quantidade = document.createElement('span');
    quantidade.className = 'text-body-secondary';
    quantidade.textContent = 'Disponíveis: ' + livro.QUANTIDADE_DISPONIVEL;

    const botaoExcluir = document.createElement('button');
    botaoExcluir.type = 'button';
    botaoExcluir.className = 'btn btn-danger btn-sm';
    botaoExcluir.textContent = 'Excluir';
    botaoExcluir.addEventListener('click', () => excluirLivro(livro.ID_LIVRO));

    rodape.appendChild(quantidade);
    rodape.appendChild(botaoExcluir);
    corpo.appendChild(rodape);
    cartao.appendChild(corpo);
    coluna.appendChild(cartao);
    listaLivros.appendChild(coluna);
    });
}

function criarDetalhe(rotulo, valor) {
    const detalhe = document.createElement('p');
    detalhe.className = 'mb-2';

    const titulo = document.createElement('strong');
    titulo.textContent = rotulo + ': ';
    detalhe.appendChild(titulo);
    detalhe.appendChild(document.createTextNode(valor));

    return detalhe;
}

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const titulo = document.getElementById('titulo').value.trim();
    const autor = document.getElementById('autor').value.trim();
    const isbn = document.getElementById('isbn').value.trim();
    const ano = document.getElementById('ano').value;
    const qtd = parseInt(document.getElementById('qtd').value, 10) || 0;

    if (!titulo || !autor || !isbn) {
    mostrarMensagem('Preencha Título, Autor e ISBN!', 'erro');
    return;
    }

    if (isbn.length !== 13) {
    mostrarMensagem('O ISBN precisa ter exatamente 13 caracteres (você digitou ' + isbn.length + ').', 'erro');
    return;
    }

    if (livros.some(l => l.ISBN === isbn)) {
    mostrarMensagem('Erro: Já existe um livro cadastrado com esse ISBN!', 'erro');
    return;
    }

    const proximoId = livros.length > 0 ? Math.max(...livros.map(l => l.ID_LIVRO)) + 1 : 1;

    livros.push({
    ID_LIVRO: proximoId,
    TITULO: titulo,
    AUTOR: autor,
    ISBN: isbn,
    ANO_PUBLICACAO: ano ? parseInt(ano, 10) : null,
    QUANTIDADE_DISPONIVEL: qtd < 0 ? 0 : qtd
    });

    salvarDados(livros);
    form.reset();
    document.getElementById('qtd').value = 1;
    renderizarLivros();
    mostrarMensagem('Livro salvo com sucesso!', 'sucesso');
});

function excluirLivro(id) {
    livros = livros.filter(livro => livro.ID_LIVRO !== id);
    salvarDados(livros);
    renderizarLivros();
    mostrarMensagem('Livro removido!', 'sucesso');
}

renderizarLivros();
