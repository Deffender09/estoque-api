class produtoController {
    
   static criarProduto (req,res) {
        let produto = req.body

            // res.send(`O produto foi criado! Nome: // {produto.nome}, Valor:${produto.preco}`)
            res.status(201).json({
            "status": "Criado",
            "codigo": 201,
            "mensagem": `O Produto foi criado!
             Nome: ${produto.nome}, valor: ${produto.preco}`
        })
    }

    static alterarProduto (req,res) {
        let id = req.params.id
        let produto = req.body
            res.status(200).json({
                "status": "Alterado",
                "codigo": 200,
                "mensagem": `O produto ${id} foi alterado! Nome: ${produto.nome}, Valor: ${produto.preco}`

        })
    } 
}


export default produtoController 