const pedidos = require("../data/pedidos.data");

const listar = (req, res) => {
    res.send(pedidos).end();
};


const buscar = (req, res) => {
    const quantidade = req.params.quantidade;

    var pdd = "";

    pedidos.forEach((pedido, index) => {
        if (pedido.quantidade === quantidade) {
            pdd = pedido;
        }
    });

    if(pdd === "") pdd = "Não Comprado";
    
    res.send(pdd).end();
};

const cadastrar = (req, res) => {
    const data = req.body;
    pedidos.push(data);
    res.status(201).send("Pedido Cadastrado com Sucesso").end();
}

    const alterar = (req, res) => {
        const stats = req.params.stats;
        const pddUpdate = req.body;

        var indice = -1;
        pedidos.forEach((pedido, index) => {
            if(pedido.stats === stats){
                indice = index;
            }
        });

        if(indice === -1){
            res.status(404).end();
        } else {
            Object.keys(pddUpdate).forEach((chave) => {
                pedidos[indice][chave] = pddUpdate[chave];
            });

            res.status(200).end();
        }

    };

module.exports = {
    listar,
    buscar,
    cadastrar,
    alterar,

};