import {Router} from 'express'
const router = Router()

import produtosController from '../controllers/produtosController.js'

router.post('/', produtosController.criar)

router.put ('/:id', produtosController.alterar)

router.delete('/:id', produtosController.deletar)

router.get('/', produtosController.listar)

export default router