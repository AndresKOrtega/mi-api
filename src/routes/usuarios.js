const express = require("express")
const router = express.Router()
const autenticar = require("../middlewares/autenticar")
const {
  obtenerUsuarios,
  obtenerUsuarioPorId,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
} = require("../controllers/usuariosController")

router.get("/", autenticar, obtenerUsuarios)
router.get("/:id", obtenerUsuarioPorId)
router.post("/", crearUsuario)
router.put("/:id", actualizarUsuario)
router.delete("/:id", eliminarUsuario)

module.exports = router