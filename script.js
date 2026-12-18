// Funções de cálculo
function calcularDesconto(preco, desconto) {
    let valorDesconto = preco * (desconto / 100);
    return preco - valorDesconto;
}

function calcularParcela(valorTotal, parcelas) {
    return valorTotal / parcelas;
}

function calcularInvestimento(valorInicial, aporteMensal, taxa, meses) {
    let saldo = valorInicial;

    for (let i = 1; i <= meses; i++) {
        saldo = saldo + (saldo * (taxa / 100));
        saldo = saldo + aporteMensal;
    }

    return saldo;
}

function calcularTotalDespesas(listaDespesas) {
    let total = 0;

    for (let i = 0; i < listaDespesas.length; i++) {
        total = total + listaDespesas[i].valor;
    }

    return total;
}

function calcularDivisao(total, pessoas) {
    return total / pessoas;
}

// Trocar de tela
function mostrarSecao(idSecao) {
    let secoes = ["inicio", "descontos", "parcelas", "investimentos", "despesas"];

    for (let i = 0; i < secoes.length; i++) {
        let elemento = document.getElementById(secoes[i]);
        if (secoes[i] === idSecao) {
            elemento.classList.remove("escondido");
        } else {
            elemento.classList.add("escondido");
        }
    }
}

// Calculadora de descontos
let formDescontos = document.getElementById("form-descontos");

formDescontos.addEventListener("submit", function (event) {
    event.preventDefault();

    let preco = Number(document.getElementById("preco-original").value);
    let desconto = Number(document.getElementById("percentual-desconto").value);
    let erro = document.getElementById("erro-descontos");
    let resultado = document.getElementById("resultado-descontos");

    if (preco <= 0 || desconto < 0 || desconto > 100 || isNaN(preco) || isNaN(desconto)) {
        erro.textContent = "Informe um preço maior que zero e um desconto entre 0% e 100%.";
        return;
    }

    erro.textContent = "";

    let precoFinal = calcularDesconto(preco, desconto);
    let economizado = preco - precoFinal;

    resultado.innerHTML =
        "<p>Preço original: <strong>R$ " + preco.toFixed(2) + "</strong></p>" +
        "<p>Desconto (" + desconto + "%): <strong>R$ " + economizado.toFixed(2) + "</strong></p>" +
        "<p class='destaque'>Preço final: R$ " + precoFinal.toFixed(2) + "</p>";
});

// Calculadora de parcelas
let formParcelas = document.getElementById("form-parcelas");

formParcelas.addEventListener("submit", function (event) {
    event.preventDefault();

    let valorTotal = Number(document.getElementById("valor-compra").value);
    let parcelas = Number(document.getElementById("qtd-parcelas").value);
    let erro = document.getElementById("erro-parcelas");
    let resultado = document.getElementById("resultado-parcelas");

    if (valorTotal <= 0 || parcelas <= 0 || isNaN(valorTotal) || isNaN(parcelas)) {
        erro.textContent = "Informe valores maiores que zero.";
        return;
    }

    erro.textContent = "";

    let valorParcela = calcularParcela(valorTotal, parcelas);

    resultado.innerHTML =
        "<p>Valor total: <strong>R$ " + valorTotal.toFixed(2) + "</strong></p>" +
        "<p>Quantidade de parcelas: <strong>" + parcelas + "x</strong></p>" +
        "<p class='destaque'>Valor de cada parcela: R$ " + valorParcela.toFixed(2) + "</p>";
});

// Simulador de investimentos
let formInvestimentos = document.getElementById("form-investimentos");

formInvestimentos.addEventListener("submit", function (event) {
    event.preventDefault();

    let valorInicial = Number(document.getElementById("valor-inicial").value);
    let aporteMensal = Number(document.getElementById("aporte-mensal").value);
    let taxa = Number(document.getElementById("taxa-mensal").value);
    let meses = Number(document.getElementById("periodo-meses").value);
    let erro = document.getElementById("erro-investimentos");
    let resultado = document.getElementById("resultado-investimentos");

    if (
        valorInicial < 0 || aporteMensal < 0 || taxa < 0 || meses <= 0 ||
        isNaN(valorInicial) || isNaN(aporteMensal) || isNaN(taxa) || isNaN(meses)
    ) {
        erro.textContent = "Verifique os valores informados. O período deve ser maior que zero.";
        return;
    }

    erro.textContent = "";

    let saldoFinal = calcularInvestimento(valorInicial, aporteMensal, taxa, meses);
    let totalInvestido = valorInicial + (aporteMensal * meses);
    let rendimento = saldoFinal - totalInvestido;

    resultado.innerHTML =
        "<p class='destaque'>Saldo final: R$ " + saldoFinal.toFixed(2) + "</p>" +
        "<p>Total investido: <strong>R$ " + totalInvestido.toFixed(2) + "</strong></p>" +
        "<p>Rendimento obtido: <strong>R$ " + rendimento.toFixed(2) + "</strong></p>" +
        "<p>Taxa aplicada: " + taxa.toFixed(2) + "% ao mês por " + meses + " meses</p>";
});

// Divisor de despesas
let despesas = [];

let formAdicionar = document.getElementById("form-adicionar-despesa");
let formDividir = document.getElementById("form-dividir-despesas");
let listaDespesas = document.getElementById("lista-despesas");
let resultadoDespesas = document.getElementById("resultado-despesas");
let erroDespesas = document.getElementById("erro-despesas");

function atualizarListaDespesas() {
    listaDespesas.innerHTML = "";

    if (despesas.length === 0) {
        listaDespesas.innerHTML = "<li class='vazio'>Nenhuma despesa adicionada ainda.</li>";
        resultadoDespesas.innerHTML = "<p>Adicione pelo menos uma despesa para ver o cálculo.</p>";
        return;
    }

    for (let i = 0; i < despesas.length; i++) {
        let li = document.createElement("li");
        li.innerHTML =
            "<span>" + despesas[i].descricao + " - R$ " + despesas[i].valor.toFixed(2) + "</span>" +
            "<button type='button' class='btn-remover' onclick='removerDespesa(" + i + ")'>Remover</button>";
        listaDespesas.appendChild(li);
    }

    atualizarResultadoDespesas();
}

function atualizarResultadoDespesas() {
    let pessoas = Number(document.getElementById("qtd-pessoas").value);

    if (despesas.length === 0) {
        resultadoDespesas.innerHTML = "<p>Adicione pelo menos uma despesa para ver o cálculo.</p>";
        return;
    }

    if (pessoas <= 0 || isNaN(pessoas)) {
        erroDespesas.textContent = "Informe uma quantidade de pessoas maior que zero.";
        return;
    }

    erroDespesas.textContent = "";

    let total = calcularTotalDespesas(despesas);
    let valorPorPessoa = calcularDivisao(total, pessoas);

    let detalhamento = "";
    for (let i = 0; i < despesas.length; i++) {
        detalhamento = detalhamento + "<li>" + despesas[i].descricao + ": R$ " + despesas[i].valor.toFixed(2) + "</li>";
    }

    resultadoDespesas.innerHTML =
        "<p>Total das despesas: <strong>R$ " + total.toFixed(2) + "</strong></p>" +
        "<p>Quantidade de pessoas: <strong>" + pessoas + "</strong></p>" +
        "<p class='destaque'>Valor por pessoa: R$ " + valorPorPessoa.toFixed(2) + "</p>" +
        "<p><strong>Detalhamento:</strong></p>" +
        "<ul>" + detalhamento + "</ul>";
}

function removerDespesa(indice) {
    despesas.splice(indice, 1);
    atualizarListaDespesas();
}

formAdicionar.addEventListener("submit", function (event) {
    event.preventDefault();

    let campoDesc = document.getElementById("desc-despesa");
    let campoValor = document.getElementById("valor-despesa");

    let descricao = campoDesc.value;
    let valor = Number(campoValor.value);

    if (descricao === "" || valor <= 0 || isNaN(valor)) {
        erroDespesas.textContent = "Informe uma descrição e um valor maior que zero.";
        return;
    }

    erroDespesas.textContent = "";

    let despesa = {
        descricao: descricao,
        valor: valor
    };

    despesas.push(despesa);

    campoDesc.value = "";
    campoValor.value = "";

    atualizarListaDespesas();
});

formDividir.addEventListener("submit", function (event) {
    event.preventDefault();

    if (despesas.length === 0) {
        erroDespesas.textContent = "Adicione pelo menos uma despesa antes de dividir.";
        return;
    }

    atualizarResultadoDespesas();
});