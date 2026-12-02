const express = require("express")
const router = express.Router()

const FilmeController = require("../controllers/FilmeController")

router.get("/", FilmeController.getAllFilmes)
router.get("/:search", FilmeController.getFilmeByFiltro)
router.get("/:id", FilmeController.getFilmeByid)
router.post("/", FilmeController.createFilme)

module.exports = router