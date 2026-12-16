const readline = require('readline-sync');
const usuarioCorreto = "admin";
const senhaCorreta = "1234";
let tentativas = 0;
let acessoPermitido = false;

while (tentativas < 3 && !acessoPermitido) {
    const usuario = readline.question("Usuario: ");
    const senha = readline.question("Senha: ");

    if (usuario === usuarioCorreto && senha === senhaCorreta) {
        console.log("Acesso permitido");
        acessoPermitido = true;
    } else {
        tentativas++;

        if (tentativas < 3) {
            console.log(`Credenciais incorretas. Tentativa ${tentativas} de 3.`);
        }
    }
}

if (!acessoPermitido) {
    console.log("Acesso bloqueado. Tres tentativas incorretas.");
}
