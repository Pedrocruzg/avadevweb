// Aqui montamos o app do Express. O servidor é iniciado em outro arquivo (server.js).

const express = require("express");
const filmesRoutes = require("./routes/filmes.routes");
const { rotaNaoEncontrada, tratadorDeErros } = require("./middlewares/erros");

const app = express();

// Faz o Express entender JSON no corpo da requisição (fica em req.body).
app.use(express.json());

// Todas as rotas de filmes começam com /filmes.
app.use("/filmes", filmesRoutes);

// A rota que não existe e tratamento de erros.
app.use(rotaNaoEncontrada);
app.use(tratadorDeErros);

module.exports = app;
