let leituras =[68, 72, 75, 81, 70, 85, 74, 79];
let limite = 80;

if (leituras.length === 0) {
	console.log("Nenhuma leitura registrada para monitoramento.");
} else {
	let soma = 0;
	let alertas = 0;
	let maior = leituras[0];
	let menor = leituras[0];

	for (let i = 0; i < leituras.length; i++) {
		let temperatura = leituras[i];
		soma = soma + temperatura;

		if (temperatura > maior) {
			maior = temperatura;
		}

		if (temperatura < menor) {
			menor = temperatura;
		}

		if (temperatura > limite) {
			console.log(temperatura + " °C - ALERTA");
			alertas = alertas + 1;
		} else {
			console.log(temperatura + " °C - NORMAL");
		}
	}

	let media = soma / leituras.length;
	let porcentagem = (alertas / leituras.length) * 100;

	console.log("Média: " + media.toFixed(2) + " °C");
	console.log("Maior temperatura: " + maior + " °C");
	console.log("Menor temperatura: " + menor + " °C");
	console.log("Quantidade de alertas: " + alertas);
	console.log("Leituras em alerta: " + porcentagem.toFixed(1) + "%");
}
