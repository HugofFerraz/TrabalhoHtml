// Seleciona os elementos do formulário
const formulario = document.getElementById("formulario");
const telefone   = document.getElementById("telefone");
const cpf        = document.getElementById("cpf");
const mensagem   = document.getElementById("mensagem");

// FUNCIONALIDADE 1: Máscara automática para telefone
telefone.addEventListener("input", function () {

    let numero = telefone.value.replace(/\D/g, "");
    numero = numero.substring(0, 11);

    if ([7, 8, 9, 10, 11].includes(numero.length)) {
        numero = numero.replace(
            /^(\d{2})(\d{5})(\d{0,4}).*/,
            "($1) $2-$3"
        );
    } else if (numero.length > 2) {
        numero = numero.replace(
            /^(\d{2})(\d{0,5})/,
            "($1) $2"
        );
    }

    telefone.value = numero;
});

// FUNCIONALIDADE 2: Máscara automática para CPF
cpf.addEventListener("input", function () {

    let numero = cpf.value.replace(/\D/g, "");
    numero = numero.substring(0, 11);

    numero = numero.replace(/^(\d{3})(\d)/, "$1.$2");
    numero = numero.replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3");
    numero = numero.replace(/\.(\d{3})(\d)/, ".$1-$2");

    cpf.value = numero;
});

// FUNCIONALIDADE 3, 4 e 5: Validação, confirmação e limpeza
formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    const nome  = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const jogo  = document.getElementById("jogo").value;

    if (nome.split(/\s+/).length < 2) {
        alert("Digite seu nome completo!");
        return;
    }

    if (telefone.value.replace(/\D/g, "").length < 10) {
        alert("Digite um telefone válido!");
        return;
    }

    if (cpf.value.replace(/\D/g, "").length !== 11) {
        alert("Digite um CPF com 11 números!");
        return;
    }

    mensagem.innerHTML =
        "Inscrição realizada com sucesso, " + nome +
        "! Você escolheu: " + jogo + ".";

    formulario.reset();
});