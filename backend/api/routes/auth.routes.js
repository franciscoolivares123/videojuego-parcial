import { Router } from 'express'
import jwt from 'jsonwebtoken'
import { registrar, ingresar } from '../../services/usuario.service.js'
import { requireAuth } from '../../middleware/auth.js'

const router = Router()
function firmar(usuario) { return jwt.sign({ sub: usuario.id }, process.env.JWT_SECRET, { expiresIn: '8h' }) }
router.post('/registro', async (req, res) => {
  const usuario = await registrar(req.body)
  res.status(201).json({ usuario, token: firmar(usuario) })
})
router.post('/login', async (req, res) => {
  const usuario = await ingresar(req.body)
  res.json({ usuario, token: firmar(usuario) })
})
router.get('/yo', requireAuth, (req, res) => res.json({ usuario: req.usuario }))
export default router
