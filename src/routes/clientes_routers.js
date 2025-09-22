import { Router } from "express";
import { ClientesController } from "../controllers/clientes_controllers.js";

export const router = Router();

router.get("/", async (req, res) => {
    try{
        const response = await  ClientesController.listarClientes();
        return res.status(200).json(response);
    }catch(err){
        res.status(500).json({ error: "Erro ao listar clientes." });
    }

    
    res.json({ message: "Lista de clientes" });
});

router.post("/", async (req, res) => {

    try{
        const novoCliente = await ClientesController.adicionarCliente(req.body);
        res.json({
            message: "Cliente adicionado com sucesso!",
            client:{
                nome: novoCliente.nome,
                email: novoCliente.email,
                telefone: novoCliente.telefone
            }
    });
    }catch(err){
        res.status(500).json({ error: "Erro ao adicionar cliente." });
    }
    

});