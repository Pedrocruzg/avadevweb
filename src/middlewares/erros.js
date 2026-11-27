// Tratamento de erros. Estes middlewares ficam DEPOIS das rotas.

// Se a rota não existe (ex.: GET /abc), responde 404 em JSON.
function rotaNaoEncontrada(req, res) {
  res.status(404).json({ erro: `Rota ${req.method} ${req.originalUrl} não encontrada.` });
}

// Pega os erros que acontecem durante a requisição.
// O Express sabe que é um tratador de erros porque a função tem 4 parâmetros.
function tratadorDeErros(err, req, res, next) {
  // JSON escrito errado (ex.: esqueceu uma aspa ou uma vírgula).
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      erro: "JSON inválido.",
      detalhes: ["O corpo da requisição não é um JSON bem formado."],
    });
  }

  // Corpo da requisição grande demais.
  if (err.type === "entity.too.large") {
    return res.status(413).json({ erro: "Corpo da requisição muito grande." });
  }

  // Qualquer outro erro: mostra no terminal e responde 500 sem dar detalhes.
  console.error(err);
  return res.status(500).json({ erro: "Erro interno do servidor." });
}

module.exports = { rotaNaoEncontrada, tratadorDeErros };
