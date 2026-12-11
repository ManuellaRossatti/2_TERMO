function calcularOrcamento(precoPeca, horas, valorHora) {
    return precoPeca + (horas * valorHora);
}

function verificarGarantia(meses) {
    if (meses <= 3) {
        return "EM GARANTIA";
    } else {
        return "FORA DA GARANTIA";
    }
}

function aplicarDesconto(total) {
    return total * 0.05;
}

module.exports = { calcularOrcamento, verificarGarantia, aplicarDesconto };
