import app from './app.js'
import { client } from './config/database.js'
import { prepararUsuarios } from './services/usuario.service.js'

let server
try {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET debe contener al menos 32 caracteres.')
  }
  await client.connect()
  await prepararUsuarios()
  const port = Number(process.env.PORT || 3333)
  server = app.listen(port, () => {
    console.log(`API de Tu Videojuego: http://localhost:${port}`)
    console.log(`Comprobación: http://localhost:${port}/api/health`)
  })
} catch (error) {
  console.error('No se pudo iniciar el backend:', error.message)
  await client.close().catch(() => {})
  process.exitCode = 1
}
if (server) {
  async function cerrar() {
    server.close(async () => {
      await client.close()
      process.exit(0)
    })
  }
  process.on('SIGINT', cerrar)
  process.on('SIGTERM', cerrar)
}
