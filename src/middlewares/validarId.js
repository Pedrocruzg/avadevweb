// Um middleware é uma função que roda ANTES do controller.
// Este confere se o id da URL é um número inteiro positivo.
// Exemplo: /filmes/abc é inválido e devolve erro 400.
// Se estiver certo, guarda o número em req.filmeId e chama next() para continuar.

function validarId(req, res, next) {
  const texto = req.params.id;

  if (!/^[1-9]\d*$/.test(texto)) {
    return res.status(400).json({
      erro: "Id inválido.",
      detalhes: ["O id na URL deve ser um número inteiro positivo."],
    });
  }

  req.filmeId = Number(texto);
  next();
}

module.exports = validarId;
