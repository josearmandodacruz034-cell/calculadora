const visor = document.getElementById('visor');
const botoes = document.querySelectorAll('button');

let expressao = '';

botoes.forEach((botao) => {
  botao.addEventListener('click', () => {
    const valor = botao.dataset.valor;
    const acao = botao.dataset.acao;

    if (acao === 'limpar') {
      expressao = '';
      visor.value = '';
      return;
    }

    if (acao === 'calcular') {
      calcularResultado();
      return;
    }

    if (valor) {
      adicionarValor(valor);
    }
  });
});

function adicionarValor(valor) {
  const operadores = ['+', '-', '*', '/'];
  const ultimoCaractere = expressao.slice(-1);

  // Evita dois operadores seguidos (ex: "5++2")
  if (operadores.includes(valor) && operadores.includes(ultimoCaractere)) {
    expressao = expressao.slice(0, -1) + valor;
  } else {
    expressao += valor;
  }

  visor.value = expressao;
}

function calcularResultado() {
  if (!expressao) return;

  try {
    // Valida se a expressão contém apenas números e operadores matemáticos
    if (!/^[0-9+\*/.-]+$/.test(expressao)) {
      throw new Error('Expressão inválida');
    }

    const resultado = Function(`"use strict"; return (${expressao})`)();

    if (!isFinite(resultado)) {
      visor.value = 'Erro';
      expressao = '';
      return;
    }

    expressao = String(Number(resultado.toFixed(8)));
    visor.value = expressao;
  } catch {
    visor.value = 'Erro';
    expressao = '';
  }
}