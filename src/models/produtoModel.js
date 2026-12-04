import db from '../database/database.js'

class ProdutoModel {

    constructor({
        id = null,preco, nome
    }) {
        this.id = id 
        this.preco = preco
        this.name = nome

    }

    criar(){
        return db("produtos").insert({
            name: this.name,
            preco: this.preco
        }).then((result) => {
            console.log(result)
            this.id = result[0]
        }).catch((err) => {
            console.log(err)
        })
    } 
    alterar(){}    
    deletar(){}    
    listars(){} 
}

export default ProdutoModel
