import { prisma } from "../models/client/prismaClient.js";

export class ClientesController {

    static async listarClientes() {
        try{
            const clientes = await prisma.cliente.findMany();
            return clientes;
        }catch(err){
            throw new Error("Erro ao listar clientes.");
        }
        
    }

    static async adicionarCliente({nome, email, telefone}) {
        try {
            const novoCliente = await prisma.cliente.create({
                data: { nome, email, telefone }
            });
            return novoCliente;
        }catch(err){
            throw new Error("Erro ao adicionar cliente.");
        }
    }
}