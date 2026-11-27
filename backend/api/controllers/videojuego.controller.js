import * as service from '../../services/videojuego.service.js'

export async function listar(req, res) {
    res.status(200).json(await service.listar(req.query))
}
export async function obtener(req, res) {
    res.status(200).json(await service.obtener(req.params.id))
}
export async function crear(req, res) {
    const juego = await service.crear(req.body)
    res.location(`/api/videojuegos/${juego._id}`).status(201).json(juego)
}
export async function reemplazar(req, res) {
    res.status(200).json(await service.reemplazar(req.params.id, req.body))
}
export async function eliminar(req, res) {
    await service.eliminar(req.params.id)
    res.status(204).end()
}
