function calcularBase(km) {
    return km * 2.10;
}

function converterMinutos(minutos) {
    return minutos / 60;
}

function calcularOrcamento(precoPeca, horas, valorHora) {
    return precoPeca + (horas * valorHora);
}



module.exports = { calcularBase, converterMinutos, calcularOrcamento };