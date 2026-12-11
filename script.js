// Projeto Integrador - Central de Utilidades
// Aluna: Ana Luisa Moreira Soares

// =========================================================
// FUNÇÕES DE CÁLCULO (Lógica das Etapas 1 e 2)
// =========================================================

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

// a) Calculadora de Descontos
function calcularPrecoComDesconto(precoOriginal, percentualDesconto) {
  const valorDesconto = precoOriginal * (percentualDesconto / 100);
  return precoOriginal - valorDesconto;
}

// b) Calculadora de Parcelas (sem juros)
function calcularValorParcela(valorTotal, quantidadeParcelas) {
  return valorTotal / quantidadeParcelas;
}

// c) Simulador de Investimentos (laço for, aporte ao final de cada mês)
function simularInvestimento(valorInicial, aporteMensal, taxaMensalPercentual, meses) {
  const taxa = taxaMensalPercentual / 100;
  let saldo = valorInicial;

  for (let mes = 1; mes <= meses; mes++) {
    saldo = saldo * (1 + taxa) + aporteMensal;
  }

  const totalInvestido = valorInicial + aporteMensal * meses;
  const rendimentoObtido = saldo - totalInvestido;

  return {
    saldoFinal: saldo,
    totalInvestido: totalInvestido,
    rendimentoObtido: rendimentoObtido
  };
}

// d) Divisor de Despesas (Array de objetos { descricao, valor })
let despesas = [
  { descricao: "Almoço", valor: 80.0 },
  { descricao: "Combustível", valor: 120.0 },
  { descricao: "Mercado", valor: 100.0 }
];

function calcularTotalDespesas(listaDespesas) {
  let total = 0;
  for (let i = 0; i < listaDespesas.length; i++) {
    total += listaDespesas[i].valor;
  }
  return total;
}

function calcularValorPorPessoa(total, quantidadePessoas) {
  return total / quantidadePessoas;
}

// =========================================================
// NAVEGAÇÃO ENTRE SEÇÕES E FERRAMENTAS
// =========================================================

function mostrarSecao(nomeSecao) {
  const secoes = document.querySelectorAll(".secao");
  secoes.forEach((secao) => secao.classList.remove("ativa"));

  const secaoAlvo = document.getElementById(`secao-${nomeSecao}`);
  if (secaoAlvo) {
    secaoAlvo.classList.add("ativa");
  }

  const links = document.querySelectorAll(".nav-link");
  links.forEach((link) => {
    link.classList.toggle("ativo", link.dataset.alvo === nomeSecao);
  });
}

function abrirFerramenta(nomeFerramenta) {
  mostrarSecao("ferramentas");

  const paineis = document.querySelectorAll(".painel-ferramenta");
  paineis.forEach((painel) => painel.classList.remove("ativo"));

  const painelAlvo = document.getElementById(`painel-${nomeFerramenta}`);
  if (painelAlvo) {
    painelAlvo.classList.add("ativo");
  }

  const abas = document.querySelectorAll(".aba-btn");
  abas.forEach((aba) => {
    aba.classList.toggle("ativa", aba.dataset.ferramenta === nomeFerramenta);
  });
}

// =========================================================
// INTEGRAÇÃO COM O DOM E EVENTOS (Etapa 3)
// =========================================================

// 1. Eventos da Calculadora de Descontos
const formDescontos = document.getElementById("form-descontos");
formDescontos.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const precoOriginal = parseFloat(document.getElementById("desc-preco").value);
  const percentual = parseFloat(document.getElementById("desc-percentual").value);
  const erroEl = document.getElementById("erro-descontos");

  if (isNaN(precoOriginal) || precoOriginal <= 0) {
    erroEl.textContent = "Informe um preço original válido maior que zero.";
    return;
  }

  if (isNaN(percentual) || percentual < 0 || percentual > 100) {
    erroEl.textContent = "Informe um percentual de desconto entre 0% e 100%.";
    return;
  }

  erroEl.textContent = "";

  const precoFinal = calcularPrecoComDesconto(precoOriginal, percentual);
  const valorEconomizado = precoOriginal - precoFinal;

  document.getElementById("res-desc-original").textContent = formatarMoeda(precoOriginal);
  document.getElementById("res-desc-label").textContent = `Desconto (${percentual}%):`;
  document.getElementById("res-desc-economizado").textContent = formatarMoeda(valorEconomizado);
  document.getElementById("res-desc-final").textContent = formatarMoeda(precoFinal);
});

// 2. Eventos da Calculadora de Parcelas
const formParcelas = document.getElementById("form-parcelas");
formParcelas.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const valorTotal = parseFloat(document.getElementById("parc-valor").value);
  const parcelas = parseInt(document.getElementById("parc-qtd").value, 10);
  const erroEl = document.getElementById("erro-parcelas");

  if (isNaN(valorTotal) || valorTotal <= 0) {
    erroEl.textContent = "Informe um valor total da compra maior que zero.";
    return;
  }

  if (isNaN(parcelas) || parcelas < 1) {
    erroEl.textContent = "A quantidade de parcelas deve ser de pelo menos 1.";
    return;
  }

  erroEl.textContent = "";

  const valorParcela = calcularValorParcela(valorTotal, parcelas);

  document.getElementById("res-parc-total").textContent = formatarMoeda(valorTotal);
  document.getElementById("res-parc-qtd").textContent = parcelas;
  document.getElementById("res-parc-valor").textContent = formatarMoeda(valorParcela);
});

// 3. Eventos do Simulador de Investimentos
const formInvestimentos = document.getElementById("form-investimentos");
formInvestimentos.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const valorInicial = parseFloat(document.getElementById("inv-inicial").value);
  const aporteMensal = parseFloat(document.getElementById("inv-aporte").value);
  const taxaMensal = parseFloat(document.getElementById("inv-taxa").value);
  const meses = parseInt(document.getElementById("inv-meses").value, 10);
  const erroEl = document.getElementById("erro-investimentos");

  if (isNaN(valorInicial) || valorInicial < 0 || isNaN(aporteMensal) || aporteMensal < 0) {
    erroEl.textContent = "Os valores inicial e de aporte mensal não podem ser negativos.";
    return;
  }

  if (valorInicial === 0 && aporteMensal === 0) {
    erroEl.textContent = "Informe um valor inicial ou um aporte mensal maior que zero.";
    return;
  }

  if (isNaN(taxaMensal) || taxaMensal < 0) {
    erroEl.textContent = "Informe uma taxa de rendimento mensal válida (0 ou maior).";
    return;
  }

  if (isNaN(meses) || meses < 1) {
    erroEl.textContent = "O período deve ser de pelo menos 1 mês.";
    return;
  }

  erroEl.textContent = "";

  const resultado = simularInvestimento(valorInicial, aporteMensal, taxaMensal, meses);
  const totalAportes = aporteMensal * meses;

  document.getElementById("res-inv-saldo").textContent = formatarMoeda(resultado.saldoFinal);
  document.getElementById("res-inv-total").textContent = formatarMoeda(resultado.totalInvestido);
  document.getElementById("res-inv-rendimento").textContent = formatarMoeda(resultado.rendimentoObtido);

  document.getElementById("res-inv-detalhes").innerHTML = `
    <p><strong>i</strong> Investimento inicial: ${formatarMoeda(valorInicial)}</p>
    <p>Aportes (${meses} ${meses === 1 ? "mês" : "meses"}): ${formatarMoeda(totalAportes)}</p>
    <p>Taxa de rendimento: ${taxaMensal.toFixed(2).replace(".", ",")}% ao mês</p>
  `;
});

// 4. Eventos e Renderização do Divisor de Despesas
function renderizarDespesas() {
  const listaEl = document.getElementById("lista-despesas");
  const detalhamentoEl = document.getElementById("res-desp-detalhamento");
  const erroEl = document.getElementById("erro-despesas");

  listaEl.innerHTML = "";
  detalhamentoEl.innerHTML = "";

  if (despesas.length === 0) {
    listaEl.innerHTML = `<li class="item-despesa"><span>Nenhuma despesa cadastrada.</span></li>`;
    detalhamentoEl.innerHTML = `<li>Nenhuma despesa incluída.</li>`;
  } else {
    despesas.forEach((item, indice) => {
      const li = document.createElement("li");
      li.className = "item-despesa";
      li.innerHTML = `
        <span>${item.descricao}</span>
        <div class="item-despesa-acoes">
          <strong>${formatarMoeda(item.valor)}</strong>
          <button type="button" class="btn-remover" title="Remover despesa" onclick="removerDespesa(${indice})">&#128465;</button>
        </div>
      `;
      listaEl.appendChild(li);

      const liResumo = document.createElement("li");
      liResumo.textContent = `${item.descricao}: ${formatarMoeda(item.valor)}`;
      detalhamentoEl.appendChild(liResumo);
    });
  }

  const total = calcularTotalDespesas(despesas);
  const qtdPessoas = parseInt(document.getElementById("desp-pessoas").value, 10);

  document.getElementById("res-desp-total").textContent = formatarMoeda(total);

  if (isNaN(qtdPessoas) || qtdPessoas < 1) {
    erroEl.textContent = "A quantidade de pessoas deve ser de pelo menos 1.";
    document.getElementById("res-desp-pessoas").textContent = "0";
    document.getElementById("res-desp-por-pessoa").textContent = formatarMoeda(0);
    return;
  }

  erroEl.textContent = "";
  const valorPorPessoa = calcularValorPorPessoa(total, qtdPessoas);

  document.getElementById("res-desp-pessoas").textContent = qtdPessoas;
  document.getElementById("res-desp-por-pessoa").textContent = formatarMoeda(valorPorPessoa);
}

function removerDespesa(indice) {
  despesas.splice(indice, 1);
  renderizarDespesas();
}

const formAdicionarDespesa = document.getElementById("form-adicionar-despesa");
formAdicionarDespesa.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const descricaoInput = document.getElementById("desp-descricao");
  const valorInput = document.getElementById("desp-valor");
  const erroEl = document.getElementById("erro-despesas");

  const descricao = descricaoInput.value.trim();
  const valor = parseFloat(valorInput.value);

  if (!descricao) {
    erroEl.textContent = "Informe a descrição da despesa.";
    return;
  }

  if (isNaN(valor) || valor <= 0) {
    erroEl.textContent = "Informe um valor válido maior que zero para a despesa.";
    return;
  }

  erroEl.textContent = "";

  despesas.push({ descricao: descricao, valor: valor });
  descricaoInput.value = "";
  valorInput.value = "";
  renderizarDespesas();
});

document.getElementById("desp-pessoas").addEventListener("input", renderizarDespesas);
document.getElementById("btn-calcular-divisao").addEventListener("click", renderizarDespesas);

// Inicializa o estado visual do Divisor de Despesas ao carregar a página
renderizarDespesas();
