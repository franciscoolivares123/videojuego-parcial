import { Router } from 'express'
import { requireAuth } from '../../middleware/auth.js'
import * as controller from '../controllers/videojuego.controller.js'
const router = Router()
router.get('/', controller.listar)
router.get('/:id', controller.obtener)
router.post('/', requireAuth, controller.crear)
router.put('/:id', requireAuth, controller.reemplazar)
router.delete('/:id', requireAuth, controller.eliminar)
export default router
