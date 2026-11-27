// Aqui ficam as regras para validar os dados de um filme.
//
//   titulo         -> texto, 1 a 150 letras
//   diretor        -> texto, 2 a 100 letras
//   anoLancamento  -> número inteiro, de 1888 até o ano atual
//   genero         -> texto, 2 a 50 letras
//   duracao        -> minutos, número inteiro de 1 a 1000
//
// As funções devolvem uma lista de erros. Lista vazia = dados corretos.

const CAMPOS = ["titulo", "diretor", "anoLancamento", "genero", "duracao"];

// Confere se é um texto com o tamanho certo.
function ehTextoValido(valor, min, max) {
  return (
    typeof valor === "string" && valor.trim().length >= min && valor.trim().length <= max
  );
}

// Uma regra para cada campo. Devolve a mensagem de erro, ou null se estiver certo.
const regras = {
  titulo: (v) =>
    ehTextoValido(v, 1, 150) ? null : "titulo deve ser um texto de 1 a 150 caracteres.",
  diretor: (v) =>
    ehTextoValido(v, 2, 100) ? null : "diretor deve ser um texto de 2 a 100 caracteres.",
  anoLancamento: (v) => {
    const anoAtual = new Date().getFullYear();
    return Number.isInteger(v) && v >= 1888 && v <= anoAtual
      ? null
      : `anoLancamento deve ser um número inteiro entre 1888 e ${anoAtual}.`;
  },
  genero: (v) =>
    ehTextoValido(v, 2, 50) ? null : "genero deve ser um texto de 2 a 50 caracteres.",
  duracao: (v) =>
    Number.isInteger(v) && v > 0 && v <= 1000
      ? null
      : "duracao deve ser um número inteiro de minutos, entre 1 e 1000.",
};

// Confere se o corpo da requisição é um objeto JSON, como { "titulo": "..." }.
function ehObjeto(corpo) {
  return corpo !== null && typeof corpo === "object" && !Array.isArray(corpo);
}

// Lista os campos enviados que não existem no filme (o "id" também não pode ser enviado).
function camposDesconhecidos(corpo) {
  return Object.keys(corpo).filter((campo) => !CAMPOS.includes(campo));
}

// Usado no POST e no PUT: todos os campos são obrigatórios.
function validarCompleto(corpo) {
  if (!ehObjeto(corpo)) {
    return ["O corpo da requisição deve ser um objeto JSON."];
  }

  const erros = [];

  camposDesconhecidos(corpo).forEach((campo) =>
    erros.push(`Campo "${campo}" não é permitido.`)
  );

  CAMPOS.forEach((campo) => {
    if (corpo[campo] === undefined) {
      erros.push(`Campo "${campo}" é obrigatório.`);
    } else {
      const erro = regras[campo](corpo[campo]);
      if (erro) erros.push(erro);
    }
  });

  return erros;
}

// Usado no PATCH: precisa de pelo menos 1 campo e só valida os campos enviados.
function validarParcial(corpo) {
  if (!ehObjeto(corpo)) {
    return ["O corpo da requisição deve ser um objeto JSON."];
  }

  const erros = [];

  camposDesconhecidos(corpo).forEach((campo) =>
    erros.push(`Campo "${campo}" não é permitido.`)
  );

  const enviados = Object.keys(corpo).filter((campo) => CAMPOS.includes(campo));
  if (enviados.length === 0 && erros.length === 0) {
    erros.push(`Envie pelo menos um campo para atualizar: ${CAMPOS.join(", ")}.`);
  }

  enviados.forEach((campo) => {
    const erro = regras[campo](corpo[campo]);
    if (erro) erros.push(erro);
  });

  return erros;
}

// Tira espaços sobrando no começo e no fim dos textos.
function normalizar(dados) {
  const limpo = { ...dados };
  ["titulo", "diretor", "genero"].forEach((campo) => {
    if (typeof limpo[campo] === "string") limpo[campo] = limpo[campo].trim();
  });
  return limpo;
}

module.exports = { validarCompleto, validarParcial, normalizar };
