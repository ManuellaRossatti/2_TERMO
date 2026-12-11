const inventario = [
  { id: 1, nome: "Torno CNC", setor: "Usinagem", operacional: true },
  { id: 2, nome: "Prensa Hidráulica", setor: "Estamparia", operacional: false },
  { id: 3, nome: "Fresadora Universal", setor: "Usinagem", operacional: true },
  { id: 4, nome: "Compressor de Ar", setor: "Manutenção", operacional: false },
  { id: 5, nome: "Torno Mecânico", setor: "Usinagem", operacional: true }
];

function buscarPorId(lista, id) {
  for (let i = 0; i < lista.length; i++) {
    if (lista[i].id === id) {
      return lista[i];
    }
  }
  return null;
}

console.log("INVENTÁRIO COMPLETO");
for (let i = 0; i < inventario.length; i++) {
  const status = inventario[i].operacional ? "Operacional" : "Parado";
  console.log(`ID ${inventario[i].id}: ${inventario[i].nome} - ${inventario[i].setor} (${status})`);
}

console.log("\nEQUIPAMENTOS PARADOS");
for (let i = 0; i < inventario.length; i++) {
  if (inventario[i].operacional === false) {
    console.log(`ID ${inventario[i].id}: ${inventario[i].nome} (${inventario[i].setor})`);
  }
}

console.log("\nCONVERSÃO JSON");
const inventarioJSON = JSON.stringify(inventario, null, 2);
console.log("Texto JSON gerado com sucesso.");
const dadosRecuperados = JSON.parse(inventarioJSON);
console.log(`Total de itens recuperados do JSON: ${dadosRecuperados.length}`);

console.log("\nTRATAMENTO DE ERRO");
const jsonInvalido = '{"id": 1, "nome": "Torno", "setor": "Usinagem"';
try {
  const objetoInvalido = JSON.parse(jsonInvalido);
  console.log(objetoInvalido);
} catch (erro) {
  console.log("Erro capturado: O JSON está malformado.");
  console.log(`Mensagem do sistema: ${erro.message}`);
}

console.log("\nCASOS DE TESTE DE BUSCA");
const buscaSucesso = buscarPorId(inventario, 3);
if (buscaSucesso !== null) {
  console.log(`ID 3 encontrado: ${buscaSucesso.nome} (${buscaSucesso.setor})`);
} else {
  console.log("ID não encontrado.");
}

const buscaFalha = buscarPorId(inventario, 99);
if (buscaFalha !== null) {
  console.log(`ID 99 encontrado: ${buscaFalha.nome}`);
} else {
  console.log("ID 99 não foi encontrado.");
}
