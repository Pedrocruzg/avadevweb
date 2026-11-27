# API de Filmes

Esta API foi criada para cadastrar, consultar, atualizar e excluir filmes de um catálogo.

O projeto foi desenvolvido utilizando **Node.js e Express**, com respostas no formato JSON. Os dados são armazenados em memória, ou seja, são reiniciados quando o servidor é desligado.

## Como executar o projeto

Primeiro, é necessário ter o Node.js 18 ou superior instalado.

Abra o terminal na pasta do projeto e execute os seguintes comandos:

```bash
npm install
npm start
```

Depois, o servidor estará disponível no endereço:

`http://localhost:3000`

Para iniciar o projeto em modo de desenvolvimento, utilize:

```bash
npm run dev
```

## Como testar a API

Para testar as funcionalidades, utilizamos o Insomnia.

1. Abra o Insomnia.
2. Importe o arquivo `insomnia/Insomnia_Filmes_API.yaml`.
3. Inicie o servidor.
4. Execute as requisições disponíveis na coleção.

## Estrutura do projeto

O projeto está organizado da seguinte forma:

```text
filmes-api/
├── insomnia/
├── src/
│   ├── server.js
│   ├── app.js
│   ├── routes/
│   ├── controllers/
│   ├── validators/
│   ├── middlewares/
│   └── data/
├── package.json
└── README.md
```

Cada pasta possui uma função. As rotas recebem as requisições, os controllers executam as operações, os validators verificam os dados e a pasta data armazena os filmes.

## Dados dos filmes

Cada filme possui os seguintes campos:

| Campo | Descrição |
|---|---|
| id | Identificação automática do filme |
| titulo | Nome do filme |
| diretor | Nome do diretor |
| anoLancamento | Ano de lançamento |
| genero | Gênero do filme |
| duracao | Duração em minutos |

Todos os campos são obrigatórios, exceto o ID, que é criado automaticamente pela API.

A API também verifica se os dados foram preenchidos corretamente e impede o cadastro de dois filmes com o mesmo título e diretor.

Exemplo de cadastro:

```json
{
  "titulo": "Cidade de Deus",
  "diretor": "Fernando Meirelles",
  "anoLancamento": 2002,
  "genero": "Drama",
  "duracao": 130
}
```

O servidor já começa com 8 filmes cadastrados como exemplo.

## Rotas da API

A API possui seis operações principais:

| Método | Rota | Função |
|---|---|---|
| GET | /filmes | Lista todos os filmes |
| GET | /filmes/:id | Consulta um filme |
| POST | /filmes | Cadastra um novo filme |
| PUT | /filmes/:id | Atualiza todos os dados |
| PATCH | /filmes/:id | Atualiza alguns dados |
| DELETE | /filmes/:id | Exclui um filme |

## Funcionamento das rotas

**GET /filmes**

Retorna a lista de todos os filmes cadastrados.

**GET /filmes/:id**

Busca um filme pelo seu ID. Caso ele não exista, a API retorna uma mensagem informando que o filme não foi encontrado.

**POST /filmes**

Cadastra um novo filme. É necessário informar título, diretor, ano de lançamento, gênero e duração.

**PUT /filmes/:id**

Atualiza todas as informações de um filme existente. Todos os campos precisam ser enviados novamente.

**PATCH /filmes/:id**

Permite atualizar apenas algumas informações do filme, sem precisar enviar todos os campos.

**DELETE /filmes/:id**

Remove um filme do catálogo utilizando seu ID.

## Códigos de resposta

A API utiliza códigos HTTP para indicar o resultado de cada requisição:

| Código | Significado |
|---|---|
| 200 | Requisição realizada com sucesso |
| 201 | Filme cadastrado com sucesso |
| 204 | Filme excluído com sucesso |
| 400 | Dados enviados incorretamente |
| 404 | Filme ou rota não encontrada |
| 409 | Já existe um filme com o mesmo título e diretor |
| 500 | Erro interno do servidor |

Quando ocorre um erro, a API retorna uma mensagem explicando o problema.

Exemplo:

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "Campo diretor é obrigatório."
  ]
}
```

## Observações

Os dados são armazenados apenas enquanto o servidor está funcionando. Quando ele é reiniciado, os oito filmes iniciais são carregados novamente.

Os IDs também não são reutilizados. Quando um filme é excluído, seu número não será utilizado em um novo cadastro.