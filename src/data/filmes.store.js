// Aqui ficam guardados os filmes. Como não usamos banco de dados,
// os filmes ficam em um array (uma lista) na memória.
// Quando o servidor reinicia, a lista volta a ser esta daqui.

const filmes = [
  { id: 1, titulo: "Cidade de Deus", diretor: "Fernando Meirelles", anoLancamento: 2002, genero: "Drama", duracao: 130 },
  { id: 2, titulo: "Interestelar", diretor: "Christopher Nolan", anoLancamento: 2014, genero: "Ficção científica", duracao: 169 },
  { id: 3, titulo: "Central do Brasil", diretor: "Walter Salles", anoLancamento: 1998, genero: "Drama", duracao: 113 },
  { id: 4, titulo: "Wicked", diretor: "Jon M. Chu", anoLancamento: 2024, genero: "Musical", duracao: 160 },
  { id: 5, titulo: "Verity", diretor: "Michael Showalter", anoLancamento: 2026, genero: "Suspense", duracao: 117 },
  { id: 6, titulo: "A Empregada", diretor: "Paul Feig", anoLancamento: 2025, genero: "Suspense", duracao: 131 },
  { id: 7, titulo: "Vingadores", diretor: "Joss Whedon", anoLancamento: 2012, genero: "Ação", duracao: 143 },
  { id: 8, titulo: "The Batman", diretor: "Matt Reeves", anoLancamento: 2022, genero: "Ação", duracao: 176 },
];

// O próximo filme criado recebe este id. Depois de usar, soma 1.
let proximoId = 9;

// Devolve todos os filmes.
function listar() {
  return filmes;
}

// Procura um filme pelo id. Se não achar, devolve undefined.
function buscarPorId(id) {
  return filmes.find((filme) => filme.id === id);
}

// Procura outro filme com o mesmo título e diretor (sem diferenciar maiúsculas).
// "ignorarId" evita comparar o filme com ele mesmo na hora de atualizar.
function buscarDuplicado(titulo, diretor, ignorarId = null) {
  const t = titulo.trim().toLowerCase();
  const d = diretor.trim().toLowerCase();
  return filmes.find(
    (filme) =>
      filme.id !== ignorarId &&
      filme.titulo.toLowerCase() === t &&
      filme.diretor.toLowerCase() === d
  );
}

// Adiciona um filme novo na lista, com um id novo.
function criar(dados) {
  const novo = { id: proximoId++, ...dados };
  filmes.push(novo);
  return novo;
}

// Troca todos os dados do filme (o id continua o mesmo).
function substituir(id, dados) {
  const indice = filmes.findIndex((filme) => filme.id === id);
  if (indice === -1) return undefined;
  filmes[indice] = { id, ...dados };
  return filmes[indice];
}

// Troca só os campos que foram enviados.
function atualizarParcial(id, dados) {
  const filme = buscarPorId(id);
  if (!filme) return undefined;
  Object.assign(filme, dados);
  return filme;
}

// Remove o filme da lista. Devolve true se removeu e false se não achou.
function remover(id) {
  const indice = filmes.findIndex((filme) => filme.id === id);
  if (indice === -1) return false;
  filmes.splice(indice, 1);
  return true;
}

module.exports = {
  listar,
  buscarPorId,
  buscarDuplicado,
  criar,
  substituir,
  atualizarParcial,
  remover,
};
