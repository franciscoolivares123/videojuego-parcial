import * as service from '../../services/jugador.service.js'
export async function listar(req,res) { res.json(await service.listar()) }
export async function obtener(req,res) { res.json(await service.obtener(req.params.id)) }
export async function crear(req,res) { const item = await service.crear(req.body); res.status(201).location(`/api/jugadores/${item._id}`).json(item) }
export async function reemplazar(req,res) { res.json(await service.reemplazar(req.params.id, req.body)) }
export async function eliminar(req,res) { await service.eliminar(req.params.id); res.status(204).end() }
