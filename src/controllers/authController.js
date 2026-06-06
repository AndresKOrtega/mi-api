const bcryptjs = require("bcryptjs")
const jwt = require("jsonwebtoken")
const prisma = require("../lib/prisma")

const ACCESS_SECRET = "access_secreto_seguro"
const REFRESH_SECRET = "refresh_secreto_seguro"

// REGISTRO
const registro = async (req, res) => {
  try {
    const { nombre, email, password } = req.body
    const hash = await bcryptjs.hash(password, 10)
    const usuario = await prisma.usuario.create({
      data: { nombre, email, password: hash }
    })
    res.status(201).json({ mensaje: "Usuario creado", id: usuario.id })
  } catch (error) {
    res.status(500).json({ error: "Error al registrar usuario" })
  }
}

// LOGIN — devuelve ambos tokens
const login = async (req, res) => {
  try {
    const { email, password } = req.body

    const usuario = await prisma.usuario.findUnique({ where: { email } })
    if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" })

    const valido = await bcryptjs.compare(password, usuario.password)
    if (!valido) return res.status(401).json({ error: "Contraseña incorrecta" })

    const accessToken = jwt.sign({ id: usuario.id }, ACCESS_SECRET, { expiresIn: "1h" })
    const refreshToken = jwt.sign({ id: usuario.id }, REFRESH_SECRET, { expiresIn: "7d" })

    res.json({ accessToken, refreshToken })
  } catch (error) {
    res.status(500).json({ error: "Error al iniciar sesión" })
  }
}

// REFRESH — genera nuevo access token
const refresh = async (req, res) => {
  try {
    const { refreshToken } = req.body

    if (!refreshToken) return res.status(401).json({ error: "Refresh token requerido" })

    const payload = jwt.verify(refreshToken, REFRESH_SECRET)
    const nuevoAccessToken = jwt.sign({ id: payload.id }, ACCESS_SECRET, { expiresIn: "1h" })

    res.json({ accessToken: nuevoAccessToken })
  } catch (error) {
    res.status(401).json({ error: "Refresh token inválido o expirado" })
  }
}

module.exports = { registro, login, refresh }