const jwt = require("jsonwebtoken")

const ACCESS_SECRET = "access_secreto_seguro"

const autenticar = (req, res, next) => {
  const authHeader = req.headers.authorization

  if (!authHeader) {
    return res.status(401).json({ error: "Token requerido" })
  }

  const token = authHeader.split(" ")[1]

  try {
    const payload = jwt.verify(token, ACCESS_SECRET)
    req.usuarioId = payload.id
    next()
  } catch (error) {
    return res.status(401).json({ error: "Token inválido o expirado" })
  }
}

module.exports = autenticar