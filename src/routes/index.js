import{Router} from 'express';
const router = Router()

import produtosRoutes from './produtosRoutes.js'

//registrar e montar as rotas dos produtos
router.use('/produtos', produtosRoutes)

export default router