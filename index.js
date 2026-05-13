const express = require("express")
const logger = require("./src/middlewares/logger")
const usuariosRouter = require("./src/routes/usuarios")

const app = express()

app.use(express.json())
app.use(logger) // middleware que loggea cada petición

app.use("/usuarios", usuariosRouter) // todas las rutas de usuarios

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000")
})