const express = require("express");
const router = express.Router();

const ClientesController = require("../controllers/clientes.controller");

router.get("/clientes", ClientesController.buscar);
router.post("/clientes", ClientesController.cadastrar);

module.exports = router;