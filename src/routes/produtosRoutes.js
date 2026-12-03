import {Router} from 'express'
const router = Router()

import produtosController from '../controllers/produtosController.js'

router.post('/', produtosController.criarProduto)

router.get('/', produtosController.alterarProduto)

router.put ('/:id',(req,res) => {
    let id = req.params.id
    let produto = req.body

    res.status(200).json({
        "status": "Alterado",
        "codigo": 200,
        "mensagem": `O produto ${id} foi alterado! Nome: ${produto.nome}, Valor: ${produto.preco}`

    })
    //res.send(`O produto ${id} foi alterado!`)
})

router.delete('/:id',(req,res) => {

    let id = req.params.id
    res.status(200).json({
        "status": "Deletado",
        "codigo": 200,
        "mensagem": `O produto ${id} foi alterado! Nome: ${produto.nome}, Valor: ${produto.preco}`

    })

    
    //res.send(`O produto ${id} foi deletado!`)
})

router.get('/', (req, res) => {
    res.status(200).json({
        "status": "Sucesso",
        "codigo": 200,
        "mensagem": `Lista de produtos`
    })
})

export default router