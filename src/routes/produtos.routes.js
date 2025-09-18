const express = require("express");
const router = express.Router();

const ProdutosController = require("../controllers/produtos.controller");

router.get("/produtos/:id",ProdutosController.buscar);
router.delete("/produtos/:id",ProdutosController.apagar);
router.patch("/produto/:id",ProdutosController.alterar);
router.post("/produto",ProdutosController.cadastrar);

module.exports = router;