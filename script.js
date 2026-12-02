// ==========================================
// FUNÇÕES DE CÁLCULO (com parâmetros e return)
// ==========================================

function calcularPrecoComDesconto(precoOriginal, percentualDesconto) {
    const valorDesconto = precoOriginal * (percentualDesconto / 100);
    return precoOriginal - valorDesconto;
}

function calcularValorParcela(valorTotal, quantidadeParcelas) {
    return valorTotal / quantidadeParcelas;
}

function simularSaldoInvestimento(valorInicial, aporteMensal, taxaMensal, meses) {
    let saldo = valorInicial;
    const taxaDecimal = taxaMensal / 100;

    for (let mes = 1; mes <= meses; mes++) {
        // Aplica o rendimento sobre o saldo acumulado e soma o aporte ao final do mês
        saldo = saldo + (saldo * taxaDecimal);
        saldo += aporteMensal;
    }

    return saldo;
}

function calcularValorPorPessoa(totalDespesas, quantidadePessoas) {
    return totalDespesas / quantidadePessoas;
}

// ==========================================
// FERRAMENTAS (entrada com prompt e saída com alert)
// ==========================================

function executarCalculadoraDescontos() {
    const precoOriginal = Number(prompt("Informe o preço original do produto (R$):"));
    const percentualDesconto = Number(prompt("Informe o percentual de desconto (%):"));

    if (isNaN(precoOriginal) || precoOriginal <= 0 || isNaN(percentualDesconto) || percentualDesconto < 0 || percentualDesconto > 100) {
        alert("Dados inválidos! Informe um preço maior que zero e um desconto entre 0% e 100%.");
        return;
    }

    const precoFinal = calcularPrecoComDesconto(precoOriginal, percentualDesconto);
    const valorEconomizado = precoOriginal - precoFinal;

    alert(
        "=== Calculadora de Descontos ===\n" +
        "Preço original: R$ " + precoOriginal.toFixed(2) + "\n" +
        "Desconto aplicado: " + percentualDesconto.toFixed(1) + "%\n" +
        "Valor economizado: R$ " + valorEconomizado.toFixed(2) + "\n" +
        "Preço final: R$ " + precoFinal.toFixed(2)
    );
}

function executarCalculadoraParcelas() {
    const valorTotal = Number(prompt("Informe o valor total da compra (R$):"));
    const quantidadeParcelas = Number(prompt("Informe a quantidade de parcelas:"));

    if (isNaN(valorTotal) || valorTotal <= 0) {
        alert("Valor total inválido! Informe um valor maior que zero.");
        return;
    }

    if (isNaN(quantidadeParcelas) || quantidadeParcelas <= 0 || !Number.isInteger(quantidadeParcelas)) {
        alert("Quantidade de parcelas inválida! Informe um número inteiro maior que zero.");
        return;
    }

    const valorParcela = calcularValorParcela(valorTotal, quantidadeParcelas);

    alert(
        "=== Calculadora de Parcelas ===\n" +
        "Valor total: R$ " + valorTotal.toFixed(2) + "\n" +
        "Quantidade de parcelas: " + quantidadeParcelas + "x\n" +
        "Valor de cada parcela: R$ " + valorParcela.toFixed(2)
    );
}

function executarSimuladorInvestimentos() {
    const valorInicial = Number(prompt("Informe o valor inicial do investimento (R$):"));
    const aporteMensal = Number(prompt("Informe o valor do aporte mensal (R$):"));
    const taxaMensal = Number(prompt("Informe a taxa de rendimento mensal (%):"));
    const meses = Number(prompt("Informe o período do investimento (em meses):"));

    if (
        isNaN(valorInicial) || valorInicial < 0 ||
        isNaN(aporteMensal) || aporteMensal < 0 ||
        isNaN(taxaMensal) || taxaMensal < 0 ||
        isNaN(meses) || meses <= 0 || !Number.isInteger(meses)
    ) {
        alert("Dados inválidos! Verifique os valores informados e tente novamente.");
        return;
    }

    const saldoFinal = simularSaldoInvestimento(valorInicial, aporteMensal, taxaMensal, meses);
    const totalInvestido = valorInicial + (aporteMensal * meses);
    const rendimentoObtido = saldoFinal - totalInvestido;

    alert(
        "=== Simulador de Investimentos ===\n" +
        "Total investido: R$ " + totalInvestido.toFixed(2) + "\n" +
        "Rendimento obtido: R$ " + rendimentoObtido.toFixed(2) + "\n" +
        "Saldo final: R$ " + saldoFinal.toFixed(2)
    );
}

function executarDivisorDespesas() {
    let totalDespesas = 0;
    let valorDespesa;

    do {
        valorDespesa = Number(prompt("Informe o valor de uma despesa (R$) ou digite 0 para encerrar:"));

        if (isNaN(valorDespesa) || valorDespesa < 0) {
            alert("Valor inválido! Informe um número positivo ou 0 para encerrar.");
        } else if (valorDespesa > 0) {
            totalDespesas += valorDespesa;
        }
    } while (valorDespesa !== 0);

    if (totalDespesas === 0) {
        alert("Nenhuma despesa foi informada.");
        return;
    }

    const quantidadePessoas = Number(prompt("Informe a quantidade de pessoas para dividir a conta:"));

    if (isNaN(quantidadePessoas) || quantidadePessoas <= 0 || !Number.isInteger(quantidadePessoas)) {
        alert("Quantidade de pessoas inválida! Informe um número inteiro maior que zero.");
        return;
    }

    const valorPorPessoa = calcularValorPorPessoa(totalDespesas, quantidadePessoas);

    alert(
        "=== Divisor de Despesas ===\n" +
        "Total das despesas: R$ " + totalDespesas.toFixed(2) + "\n" +
        "Quantidade de pessoas: " + quantidadePessoas + "\n" +
        "Valor por pessoa: R$ " + valorPorPessoa.toFixed(2)
    );
}

// ==========================================
// MENU PRINCIPAL (do...while + switch)
// ==========================================

function iniciarCentral() {
    let opcao;

    do {
        opcao = prompt(
            "Central de Utilidades - Escolha uma ferramenta:\n" +
            "1 - Calculadora de Descontos\n" +
            "2 - Calculadora de Parcelas\n" +
            "3 - Simulador de Investimentos\n" +
            "4 - Divisor de Despesas\n" +
            "0 - Sair"
        );

        switch (opcao) {
            case "1":
                executarCalculadoraDescontos();
                break;
            case "2":
                executarCalculadoraParcelas();
                break;
            case "3":
                executarSimuladorInvestimentos();
                break;
            case "4":
                executarDivisorDespesas();
                break;
            case "0":
            case null:
                alert("Encerrando a Central de Utilidades. Até logo!");
                break;
            default:
                alert("Opção inválida! Escolha um número de 0 a 4.");
        }
    } while (opcao !== "0" && opcao !== null);
}

// Inicia o menu automaticamente ao abrir a página
iniciarCentral();