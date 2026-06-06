const express = require("express")
const logger = require("./src/middlewares/logger")
const usuariosRouter = require("./src/routes/usuarios")
const authRouter = require("./src/routes/auth")

const app = express()

app.use(express.json())
app.use(logger)

app.use("/usuarios", usuariosRouter)
app.use("/auth", authRouter)

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000")
})