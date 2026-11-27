import jwt from 'jsonwebtoken'
import { buscarPublicoPorId } from '../services/usuario.service.js'
export async function requireAuth(req, res, next) {
  const encabezado = req.get('authorization') || ''
  const token = /^Bearer (.+)$/i.exec(encabezado)?.[1]
  if (!token) return res.status(401).json({ mensaje: 'Iniciá sesión para continuar.' })
  try {
    const datos = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] })
    const usuario = await buscarPublicoPorId(datos.sub)
    if (!usuario) return res.status(401).json({ mensaje: 'La cuenta ya no existe.' })
    req.usuario = usuario
    next()
  } catch (error) {
    if (error.status === 500) return next(error)
    res.status(401).json({ mensaje: 'Tu sesión venció o el token no es válido.' })
  }
}
