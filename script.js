// data
function mostrarData() {

    const agora = new Date();

    const diasSemana = [
        "domingo", "segunda-feira", "terça-feira",
        "quarta-feira", "quinta-feira", "sexta-feira", "sábado"
    ];

    const meses = [
        "janeiro", "fevereiro", "março", "abril",
        "maio", "junho", "julho", "agosto",
        "setembro", "outubro", "novembro", "dezembro"
    ];

    const diaSemana = diasSemana[agora.getDay()];
    const dia = agora.getDate();
    const mes = meses[agora.getMonth()];
    const ano = agora.getFullYear();

    document.getElementById("data").innerHTML =
        `${diaSemana}, ${dia} de ${mes} de ${ano}`;
}

mostrarData();


// relogio
function atualizarRelogio() {

    const agora = new Date();

    let horas = agora.getHours();
    let minutos = agora.getMinutes();
    let segundos = agora.getSeconds();

    // Zero à esquerda
    horas = horas < 10 ? "0" + horas : horas;
    minutos = minutos < 10 ? "0" + minutos : minutos;
    segundos = segundos < 10 ? "0" + segundos : segundos;

    document.getElementById("relogio").innerHTML =
        `${horas}:${minutos}:${segundos}`;
}

let intervalo = setInterval(atualizarRelogio, 1000);


// nome
function mostrarNome() {

    let nome = document.getElementById("nome").value;

    if (nome.trim() === "") {
        document.getElementById("mensagem").innerHTML =
            "Erro: Digite seu nome.";
        return;
    }

    document.getElementById("mensagem").innerHTML =
        `Olá, ${nome}! Seja bem-vindo(a)!`;
}

// limpar nome
function limpar() {

    document.getElementById("nome").value = "";
    document.getElementById("mensagem").innerHTML = "";
    document.getElementById("contador").innerHTML = "";
    document.getElementById("btnEnviar").disabled = true;
}


// contar caracteres
function contarCaracteres() {

    let nome = document.getElementById("nome").value;

    document.getElementById("contador").innerHTML =
        `Caracteres: ${nome.length}/15`;

    document.getElementById("btnEnviar").disabled =
        nome.trim() === "";
}


//pausar relogio
function pausarRelogio() {
    clearInterval(intervalo);
}