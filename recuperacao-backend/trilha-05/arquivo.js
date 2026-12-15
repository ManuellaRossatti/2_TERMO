// 1
const produto1 = { id: 1, nome: "Parafuso", quantidade: 50, preco: 0.50 };
const produto2 = { id: 2, nome: "Porca", quantidade: 100, preco: 0.25 };
const produto3 = { id: 3, nome: "Arruela", quantidade: 80, preco: 0.15 };

const produtos = [produto1, produto2, produto3];

for (let i = 0; i < produtos.length; i++) {
    console.log(`Produto: ${produtos[i].nome}`);
}


// 2

const maquinas = [
    { id: 101, nome: "Torno CNC", operacional: true },
    { id: 102, nome: "Prensa Hidráulica", operacional: true },
    { id: 103, nome: "Fresadora", operacional: false },
    { id: 104, nome: "Esmeril", operacional: true }
];

let quantidadeOperacionais = 0;

for (let i = 0; i < maquinas.length; i++) {
    if (maquinas[i].operacional === true) {
        quantidadeOperacionais++;
    }
}

console.log(`Máquinas operacionais: ${quantidadeOperacionais}`);


// 3

const equipamentos = [
    { id: 1, nome: "Furadeira" },
    { id: 2, nome: "Lixadeira" },
    { id: 3, nome: "Serra Fita" }
];

const textoJson = JSON.stringify(equipamentos);
console.log("Texto em formato JSON:");
console.log(textoJson);

const dadosReconvertidos = JSON.parse(textoJson);

console.log(`Primeiro nome preservado: ${dadosReconvertidos[0].nome}`);
