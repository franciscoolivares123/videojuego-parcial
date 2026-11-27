import bcrypt from 'bcryptjs'
import { db } from '../config/database.js'
import { ObjectId } from 'mongodb'
import { errorHttp } from '../utils/validation.js'
const collection = db.collection('usuarios')
export async function registrar(datos) {
  const nombre = typeof datos?.nombre === 'string' ? datos.nombre.trim() : ''
  const email = typeof datos?.email === 'string' ? datos.email.trim().toLowerCase() : ''
  const password = datos?.password
  if (nombre.length < 2 || nombre.length > 100) throw errorHttp(400, 'El nombre debe tener entre 2 y 100 caracteres.')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) throw errorHttp(400, 'Ingresá un correo válido.')
  if (typeof password !== 'string' || password.length < 8 || password.length > 72) throw errorHttp(400, 'La contraseña debe tener entre 8 y 72 caracteres.')
  if (await collection.findOne({ email })) throw errorHttp(409, 'El correo ya está registrado.')
  const passwordHash = await bcrypt.hash(password, 12)
  try {
    const { insertedId } = await collection.insertOne({ nombre, email, passwordHash, creado: new Date() })
    return { id: String(insertedId), nombre, email }
  } catch (e) {
    if (e.code === 11000) throw errorHttp(409, 'El correo ya está registrado.')
    throw e
  }
}
export async function ingresar(datos) {
  const email = typeof datos?.email === 'string' ? datos.email.trim().toLowerCase() : ''
  const usuario = await collection.findOne({ email })
  if (!usuario || typeof datos?.password !== 'string' || !(await bcrypt.compare(datos.password, usuario.passwordHash))) throw errorHttp(401, 'Correo o contraseña incorrectos.')
  return { id: String(usuario._id), nombre: usuario.nombre, email: usuario.email }
}
export async function buscarPublicoPorId(id) {
  if (typeof id !== 'string' || !/^[a-f0-9]{24}$/i.test(id)) return null
  const usuario = await collection.findOne({ _id: new ObjectId(id) }, { projection: { nombre: 1, email: 1 } })
  return usuario ? { id: String(usuario._id), nombre: usuario.nombre, email: usuario.email } : null
}
export async function prepararUsuarios() { await collection.createIndex({ email: 1 }, { unique: true }) }
