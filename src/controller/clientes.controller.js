const clientes = require("../data/clientes.data");

const buscar = (req, res) => {
    const cpf = req.params.cpf;

    var user = "";

    clientes.forEach((cliente, index) => {
        if (cliente.cpf === cpf) {
            user = cliente;
        }
    });

    if(user === "") user = "Não encontrado";
    
    res.send(user).end();
};

const cadastrar = (req, res) => {
    const data = req.body;
    clientes.push(data);
    res.status(201).send("Cadastrado com Sucesso").end();
}

module.exports = {
    buscar,
    cadastrar
};