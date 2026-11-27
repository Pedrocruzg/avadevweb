// Aqui ligamos cada rota (método + caminho) a uma função do controller.

const express = require("express");
const controller = require("../controllers/filmes.controller");
const validarId = require("../middlewares/validarId");

const router = express.Router();

// Rotas sem id
router.get("/", controller.listar); //   GET  /filmes
router.post("/", controller.criar); //   POST /filmes

// Rotas com id: o validarId roda antes para conferir o id da URL
router.get("/:id", validarId, controller.consultar); //          GET    /filmes/:id
router.put("/:id", validarId, controller.substituir); //         PUT    /filmes/:id
router.patch("/:id", validarId, controller.atualizarParcial); // PATCH  /filmes/:id
router.delete("/:id", validarId, controller.excluir); //         DELETE /filmes/:id

module.exports = router;
