const prisma = require("../lib/prisma")

const obtenerUsuarios = async (req, res) => {
  try {
    const usuarios = await prisma.usuario.findMany({
      select: {
        id: true,
        nombre: true,
        email: true,
        edad: true,
        createdAt: true
        // password: false — no se incluye
      }
    })
    res.json(usuarios)
  } catch (error) {
    res.status(500).json({ error: "Error al obtener usuarios" })
  }
}

const obtenerUsuarioPorId = async (req, res) => {
  try {
    const usuario = await prisma.usuario.findUnique({
      where: { id: parseInt(req.params.id) }
    })
    if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" })
    res.json(usuario)
  } catch (error) {
    res.status(500).json({ error: "Error al obtener usuario" })
  }
}

const crearUsuario = async (req, res) => {
  try {
    const { nombre, email, edad } = req.body
    const usuario = await prisma.usuario.create({
      data: { nombre, email, edad }
    })
    res.status(201).json(usuario)
  } catch (error) {
    res.status(500).json({ error: "Error al crear usuario" })
  }
}

const actualizarUsuario = async (req, res) => {
  try {
    const usuario = await prisma.usuario.update({
      where: { id: parseInt(req.params.id) },
      data: req.body
    })
    res.json(usuario)
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar usuario" })
  }
}

const eliminarUsuario = async (req, res) => {
  try {
    await prisma.usuario.delete({
      where: { id: parseInt(req.params.id) }
    })
    res.json({ mensaje: "Usuario eliminado" })
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar usuario" })
  }
}

module.exports = {
  obtenerUsuarios,
  obtenerUsuarioPorId,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
}