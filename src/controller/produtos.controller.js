const produtos = require("../data/produtos.data");

const buscar = (req, res) => {
    const id = req.params.id;

    var prdt = "";

    produtos.forEach((produto, index) => {
        if (produto.id === id) {
            prdt = produto;
        }
    });

    if(prdt === "") prdt = "Produto Nao encontrado";
    
    res.send(prdt).end();
};


const cadastrar = (req, res) => {
    const data = req.body;
    produtos.push(data);
    res.status(201).send("Cadastrado com Sucesso").end();
}

const apagar = (req, res) => {
    const id = req.params.id;
    var indice = -1;
    produtos.forEach((produto, index) => {
        if(produto.id === id){
            indice = index;
        }
    });

    if(indice === -1){
        res.status(404).end();
    }else {
        produtos.splice(indice, 1);
        res.status(200).end();
    }

};

    const alterar = (req, res) => {
        const id = req.params.id;
        const prdtUpdate = req.body;

        var indice = -1;
        produtos.forEach((produto, index) => {
            if(produto.id === id){
                indice = index;
            }
        });

        if(indice === -1){
            res.status(404).end();
        } else {
            Object.keys(prdtUpdate).forEach((chave) => {
                produtos[indice][chave] = prdtUpdate[chave];
            });

            res.status(200).end();
        }

    };

module.exports = {
    buscar,
    cadastrar,
    apagar, 
    alterar
};