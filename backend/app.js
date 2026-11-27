import express from 'express'
import cors from 'cors'
import authRoutes from './api/routes/auth.routes.js'
import juegosRoutes from './api/routes/videojuego.routes.js'
import jugadoresRoutes from './api/routes/jugador.routes.js'

const app = express()
app.disable('x-powered-by')
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }))
app.use(express.json({ limit: '50kb' }))
app.get('/api/health', (_req, res) => res.json({ estado: 'ok', aplicacion: 'Tu Videojuego API' }))
app.use('/api/auth', authRoutes)
app.use('/api/videojuegos', juegosRoutes)
app.use('/api/jugadores', jugadoresRoutes)
app.use('/api', (_req, res) => res.status(404).json({ mensaje: 'Recurso no encontrado.' }))
app.use((error, _req, res, _next) => {
  const status = error.type === 'entity.parse.failed' ? 400 : error.type === 'entity.too.large' ? 413 : (error.status || 500)
  if (status >= 500) console.error('Error del servidor:', error)
  res.status(status).json({ mensaje: status >= 500 ? 'Ocurrió un error interno.' : (error.type === 'entity.parse.failed' ? 'El JSON enviado no es válido.' : error.message) })
})
export default app
