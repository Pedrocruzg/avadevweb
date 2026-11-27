// O controller tem a lógica de cada rota: o que fazer quando chega uma requisição.
//
// Códigos de status que usamos:
//   200 -> deu certo
//   201 -> criou um filme novo
//   204 -> excluiu (a resposta vem sem conteúdo)
//   400 -> dados inválidos
//   404 -> filme não encontrado
//   409 -> conflito: já existe um filme com o mesmo título e diretor

const store = require("../data/filmes.store");
const { validarCompleto, validarParcial, normalizar } = require("../validators/filme.validator");

// Monta a resposta de erro no mesmo formato sempre.
function respostaErro(res, status, mensagem, detalhes) {
  const corpo = { erro: mensagem };
  if (detalhes) corpo.detalhes = detalhes;
  return res.status(status).json(corpo);
}

// GET /filmes -> lista todos
function listar(req, res) {
  return res.status(200).json(store.listar());
}

// GET /filmes/:id -> mostra um filme
function consultar(req, res) {
  const filme = store.buscarPorId(req.filmeId);
  if (!filme) {
    return respostaErro(res, 404, `Filme com id ${req.filmeId} não encontrado.`);
  }
  return res.status(200).json(filme);
}

// POST /filmes -> cria um filme
function criar(req, res) {
  const erros = validarCompleto(req.body);
  if (erros.length > 0) {
    return respostaErro(res, 400, "Dados inválidos.", erros);
  }

  const dados = normalizar(req.body);

  if (store.buscarDuplicado(dados.titulo, dados.diretor)) {
    return respostaErro(res, 409, "Já existe um filme com esse título e diretor.");
  }

  const novo = store.criar(dados);
  // O cabeçalho Location diz onde o filme novo pode ser consultado.
  res.location(`/filmes/${novo.id}`);
  return res.status(201).json(novo);
}

// PUT /filmes/:id -> troca o filme inteiro (todos os campos são obrigatórios)
function substituir(req, res) {
  const existente = store.buscarPorId(req.filmeId);
  if (!existente) {
    return respostaErro(res, 404, `Filme com id ${req.filmeId} não encontrado.`);
  }

  const erros = validarCompleto(req.body);
  if (erros.length > 0) {
    return respostaErro(res, 400, "Dados inválidos.", erros);
  }

  const dados = normalizar(req.body);

  if (store.buscarDuplicado(dados.titulo, dados.diretor, req.filmeId)) {
    return respostaErro(res, 409, "Já existe um filme com esse título e diretor.");
  }

  const atualizado = store.substituir(req.filmeId, dados);
  return res.status(200).json(atualizado);
}

// PATCH /filmes/:id -> troca só os campos enviados
function atualizarParcial(req, res) {
  const existente = store.buscarPorId(req.filmeId);
  if (!existente) {
    return respostaErro(res, 404, `Filme com id ${req.filmeId} não encontrado.`);
  }

  const erros = validarParcial(req.body);
  if (erros.length > 0) {
    return respostaErro(res, 400, "Dados inválidos.", erros);
  }

  const dados = normalizar(req.body);

  // Usa o valor novo se foi enviado, senão usa o que o filme já tem.
  const titulo = dados.titulo ?? existente.titulo;
  const diretor = dados.diretor ?? existente.diretor;
  if (store.buscarDuplicado(titulo, diretor, req.filmeId)) {
    return respostaErro(res, 409, "Já existe um filme com esse título e diretor.");
  }

  const atualizado = store.atualizarParcial(req.filmeId, dados);
  return res.status(200).json(atualizado);
}

// DELETE /filmes/:id -> exclui um filme
function excluir(req, res) {
  const removido = store.remover(req.filmeId);
  if (!removido) {
    return respostaErro(res, 404, `Filme com id ${req.filmeId} não encontrado.`);
  }
  return res.status(204).send();
}

module.exports = { listar, consultar, criar, substituir, atualizarParcial, excluir };
