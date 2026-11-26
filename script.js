let senha = Math.floor(Math.random() * 50) + 1;

let tentativas = 0;

let jogoFinalizado = false;


function verificar() {

    if (jogoFinalizado) {
        return;
    }

    let campo = document.getElementById("numero");

    let numero = Number(campo.value);

    let mensagem = document.getElementById("mensagem");

    let alerta = document.getElementById("alerta");


    // Verificar se o número é válido

    if (
        campo.value === "" ||
        !Number.isInteger(numero) ||
        numero < 1 ||
        numero > 50
    ) {

        mensagem.innerText =
            "Digite um número de 1 até 50!";

        return;
    }


    tentativas++;

    document.getElementById("tentativas").innerText =
        tentativas;


    // Se acertar a senha

    if (numero === senha) {

        mensagem.innerText = "Você acertou! 💖";

        document.getElementById("imagemCofre").src =
            "imagens/aberto.png";

        document.getElementById("resultado").innerText =
            "Você conseguiu em " + tentativas + " tentativas!";

        document.getElementById("overview").style.display =
            "flex";

        jogoFinalizado = true;

        campo.value = "";

        return;
    }


    // Dar dicas

    if (numero < senha) {

        mensagem.innerText =
            "A senha é maior! 💗";

    } else {

        mensagem.innerText =
            "A senha é menor! 💗";

    }


    // Avisar quando restarem duas tentativas

    let restantes = 7 - tentativas;

    if (restantes === 2) {

        alerta.innerText =
            "Atenção! Restam apenas 2 tentativas!";

        alerta.classList.add("alerta-piscando");

    }


    // Se acabar as tentativas

    if (tentativas === 7) {

        mensagem.innerText =
            "Suas tentativas acabaram!";

        alerta.innerText =
            "A senha era " + senha + ".";

        jogoFinalizado = true;

    }


    campo.value = "";

    campo.focus();

}


// FUNÇÃO PARA REINICIAR O JOGO

function reiniciar() {

    senha = Math.floor(Math.random() * 50) + 1;

    tentativas = 0;

    jogoFinalizado = false;


    document.getElementById("tentativas").innerText =
        "0";

    document.getElementById("mensagem").innerText =
        "Boa sorte! 💕";

    document.getElementById("alerta").innerText =
        "";

    document.getElementById("alerta").classList.remove(
        "alerta-piscando"
    );

    document.getElementById("numero").value = "";

    document.getElementById("imagemCofre").src =
        "imagens/fechado.png";

    document.getElementById("overview").style.display =
        "none";

    document.getElementById("numero").focus();

}


// PERMITIR JOGAR APERTANDO ENTER

document.getElementById("numero").addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            verificar();

        }

    }
);