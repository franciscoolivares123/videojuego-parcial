import { ObjectId } from 'mongodb'
import { db } from '../config/database.js'
import { errorHttp, validarFiltros, validarVideojuego } from '../utils/validation.js'

const collection = db.collection('videojuegos')
function filtroId(id) {
    if (typeof id !== 'string' || !/^[a-fA-F0-9]{24}$/.test(id)) throw errorHttp(400, 'ID inválido.')
    return { _id: new ObjectId(id), eliminado: { $ne: true } }
}

export async function listar(query = {}) {
    return collection.find(validarFiltros(query)).sort({ nombre: 1, _id: 1 }).toArray()
}

export async function obtener(id) {
    const juego = await collection.findOne(filtroId(id))
    if (!juego) throw errorHttp(404, 'Videojuego no encontrado.')
    return juego
}

export async function crear(datos) {
    const juego = { ...validarVideojuego(datos), eliminado: false }
    const resultado = await collection.insertOne(juego)
    return { ...juego, _id: resultado.insertedId }
}

export async function reemplazar(id, datos) {
    const filtro = filtroId(id)
    const juego = { ...validarVideojuego(datos), eliminado: false }
    const resultado = await collection.replaceOne(filtro, juego)
    if (!resultado.matchedCount) throw errorHttp(404, 'Videojuego no encontrado.')
    return { ...juego, _id: filtro._id }
}

export async function eliminar(id) {
    const resultado = await collection.updateOne(filtroId(id), { $set: { eliminado: true } })
    if (!resultado.matchedCount) throw errorHttp(404, 'Videojuego no encontrado.')
}
