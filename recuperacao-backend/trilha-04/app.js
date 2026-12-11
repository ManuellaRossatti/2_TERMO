const calculos = require('./calculos');
const funcoesFrete = require('./funcoesFrete');
const funcoes = require('./funcoesManutencao');

console.log(calculos.calcularBase(50));

console.log(calculos.converterMinutos(120));
console.log(calculos.converterMinutos(90));

console.log(calculos.calcularOrcamento(50, 2, 40).toFixed(2));
console.log(calculos.calcularOrcamento(75, 3, 50).toFixed(2));

console.log(funcoesFrete.calcularFrete(50)); 
console.log(funcoesFrete.verificarPrazo(50));

console.log(funcoesFrete.calcularFrete(102).toFixed(2)); 
console.log(funcoesFrete.verificarPrazo(102));

console.log(funcoes.calcularOrcamento(100, 2, 50).toFixed(2));
console.log(funcoes.aplicarDesconto(200).toFixed(2));
console.log((funcoes.calcularOrcamento(100, 2, 50) - funcoes.aplicarDesconto(200)).toFixed(2));
console.log(funcoes.verificarGarantia(2));

console.log(funcoes.calcularOrcamento(100, 2, 50).toFixed(2));
console.log(funcoes.aplicarDesconto(200).toFixed(2));
console.log((funcoes.calcularOrcamento(100, 2, 50) - funcoes.aplicarDesconto(200)).toFixed(2));
console.log(funcoes.verificarGarantia(3));

console.log(funcoes.calcularOrcamento(100, 2, 50).toFixed(2));
console.log(funcoes.aplicarDesconto(200).toFixed(2));
console.log((funcoes.calcularOrcamento(100, 2, 50) - funcoes.aplicarDesconto(200)).toFixed(2));
console.log(funcoes.verificarGarantia(4));

console.log(funcoes.calcularOrcamento(200, 2, 50).toFixed(2));
console.log(funcoes.aplicarDesconto(200).toFixed(2));
console.log((funcoes.calcularOrcamento(100, 2, 50) - funcoes.aplicarDesconto(200)).toFixed(2));
console.log(funcoes.verificarGarantia(5));