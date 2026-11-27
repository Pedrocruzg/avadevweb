// Este arquivo liga o servidor. É o que o "npm start" executa.

const app = require("./app");

// Usa a porta 3000, a não ser que exista outra definida em PORT.
const PORTA = process.env.PORT || 3000;

app.listen(PORTA, () => {
  console.log(`API de Filmes rodando em http://localhost:${PORTA}`);
});
