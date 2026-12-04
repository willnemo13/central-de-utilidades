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

// Ferramentas
function calculadoraDescontos() {
    let preco = Number(prompt("Digite o preço original do produto (R$):"));
    let desconto = Number(prompt("Digite o percentual de desconto (%):"));

    if (preco <= 0 || desconto < 0 || desconto > 100 || isNaN(preco) || isNaN(desconto)) {
        alert("Valores inválidos! Tente novamente.");
    } else {
        let precoFinal = calcularDesconto(preco, desconto);
        let economizado = preco - precoFinal;

        alert(
            "Calculadora de Descontos\n" +
            "Preço original: R$ " + preco.toFixed(2) + "\n" +
            "Desconto: " + desconto + "%\n" +
            "Valor economizado: R$ " + economizado.toFixed(2) + "\n" +
            "Preço final: R$ " + precoFinal.toFixed(2)
        );
    }
}

function calculadoraParcelas() {
    let valorTotal = Number(prompt("Digite o valor total da compra (R$):"));
    let parcelas = Number(prompt("Digite a quantidade de parcelas:"));

    if (valorTotal <= 0 || parcelas <= 0 || isNaN(valorTotal) || isNaN(parcelas)) {
        alert("Valores inválidos! Informe valores maiores que zero.");
    } else {
        let valorParcela = calcularParcela(valorTotal, parcelas);

        alert(
            "Calculadora de Parcelas\n" +
            "Valor total: R$ " + valorTotal.toFixed(2) + "\n" +
            "Parcelas: " + parcelas + "x\n" +
            "Valor de cada parcela: R$ " + valorParcela.toFixed(2)
        );
    }
}

function simuladorInvestimentos() {
    let valorInicial = Number(prompt("Digite o valor inicial (R$):"));
    let aporteMensal = Number(prompt("Digite o aporte mensal (R$):"));
    let taxa = Number(prompt("Digite a taxa de rendimento mensal (%):"));
    let meses = Number(prompt("Digite o período em meses:"));

    if (
        valorInicial < 0 || aporteMensal < 0 || taxa < 0 || meses <= 0 ||
        isNaN(valorInicial) || isNaN(aporteMensal) || isNaN(taxa) || isNaN(meses)
    ) {
        alert("Valores inválidos! Verifique os números digitados.");
    } else {
        let saldoFinal = calcularInvestimento(valorInicial, aporteMensal, taxa, meses);
        let totalInvestido = valorInicial + (aporteMensal * meses);
        let rendimento = saldoFinal - totalInvestido;

        alert(
            "Simulador de Investimentos\n" +
            "Total investido: R$ " + totalInvestido.toFixed(2) + "\n" +
            "Rendimento obtido: R$ " + rendimento.toFixed(2) + "\n" +
            "Saldo final: R$ " + saldoFinal.toFixed(2)
        );
    }
}

function divisorDespesas() {
    let despesas = [];
    let continuar = "s";

    do {
        let descricao = prompt("Digite a descrição da despesa (ex: Almoço):");
        let valor = Number(prompt("Digite o valor da despesa (R$):"));

        if (descricao === "" || descricao === null || valor <= 0 || isNaN(valor)) {
            alert("Despesa inválida! Tente novamente.");
        } else {
            let despesa = {
                descricao: descricao,
                valor: valor
            };
            despesas.push(despesa);
        }

        continuar = prompt("Deseja adicionar outra despesa? (s/n)");
    } while (continuar === "s" || continuar === "S");

    if (despesas.length === 0) {
        alert("Nenhuma despesa foi cadastrada.");
    } else {
        let pessoas = Number(prompt("Digite a quantidade de pessoas:"));

        if (pessoas <= 0 || isNaN(pessoas)) {
            alert("Quantidade de pessoas inválida!");
        } else {
            let total = calcularTotalDespesas(despesas);
            let valorPorPessoa = calcularDivisao(total, pessoas);

            let listaTexto = "";
            for (let i = 0; i < despesas.length; i++) {
                listaTexto = listaTexto + "- " + despesas[i].descricao + ": R$ " + despesas[i].valor.toFixed(2) + "\n";
            }

            alert(
                "Divisor de Despesas\n\n" +
                "Despesas cadastradas:\n" +
                listaTexto + "\n" +
                "Total das despesas: R$ " + total.toFixed(2) + "\n" +
                "Quantidade de pessoas: " + pessoas + "\n" +
                "Valor por pessoa: R$ " + valorPorPessoa.toFixed(2)
            );
        }
    }
}

// Menu principal
function iniciarCentral() {
    let opcao;

    do {
        opcao = prompt(
            "Central de Utilidades\n" +
            "1 - Calculadora de Descontos\n" +
            "2 - Calculadora de Parcelas\n" +
            "3 - Simulador de Investimentos\n" +
            "4 - Divisor de Despesas\n" +
            "0 - Sair"
        );

        switch (opcao) {
            case "1":
                calculadoraDescontos();
                break;
            case "2":
                calculadoraParcelas();
                break;
            case "3":
                simuladorInvestimentos();
                break;
            case "4":
                divisorDespesas();
                break;
            case "0":
                alert("Saindo da Central de Utilidades.");
                break;
            default:
                alert("Opção inválida!");
        }
    } while (opcao !== "0" && opcao !== null);
}

iniciarCentral();