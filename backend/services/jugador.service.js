import { ObjectId } from 'mongodb'
import { db } from '../config/database.js'
import { validarJugador, errorHttp } from '../utils/validation.js'
const collection = db.collection('jugadores')
const idFiltro = id => { if (typeof id !== 'string' || !/^[a-f0-9]{24}$/i.test(id)) throw errorHttp(400, 'ID inválido.'); return { _id: new ObjectId(id) } }
export async function listar() { return collection.find().sort({ nombre: 1 }).toArray() }
export async function obtener(id) { const item = await collection.findOne(idFiltro(id)); if (!item) throw errorHttp(404,'Jugador no encontrado.'); return item }
export async function crear(datos) { const item = validarJugador(datos); const { insertedId } = await collection.insertOne(item); return { ...item, _id: insertedId } }
export async function reemplazar(id, datos) { const item = validarJugador(datos); const result = await collection.replaceOne(idFiltro(id),item); if (!result.matchedCount) throw errorHttp(404,'Jugador no encontrado.'); return { ...item, _id: new ObjectId(id) } }
export async function eliminar(id) { const result = await collection.deleteOne(idFiltro(id)); if (!result.deletedCount) throw errorHttp(404,'Jugador no encontrado.') }
