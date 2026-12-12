import clienteService from '../services/clienteService.js';
import Cliente from '../models/Cliente.js';

const clienteController = {
    recuperarClientes: async (req, res) => {
        try {
            const clientes = await clienteService.recuperarClientes();
            res.status(200).json({
                message: "Clientes recuperados com sucesso",
                data: clientes
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao recuperar clientes",
                error: error.message
            });
        }
    },
    recuperarClientePorId: async (req, res) => {
        const clienteId = Number(req.params.id);

        try {
            const cliente = await clienteService.recuperarClientePorId(clienteId);

            if (!cliente) {
                return res.status(404).json({
                    message: "Cliente não encontrado"
                });
            }
            res.status(200).json({
                message: "Cliente recuperado com sucesso",
                data: cliente
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao recuperar cliente",
                error: error.message
            });
        }
    },
    removerCliente: async (req, res) => {
       const clienteId = Number(req.params.id);

        try {
            const resultado = await clienteService.removerCliente(clienteId);

            if (resultado.affectedRows === 0) {
                throw new Error("Cliente não encontrado");
            }

            res.status(200).json({
                message: "Cliente removido com sucesso"
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao remover cliente",
                error: error.message
            });
        }
    },
    criarCliente: async (req, res) => {
        const { nome,telefone } = req.body;

        const cliente = new Cliente(nome,telefone);

        try {
            // validação simples para garantir que os campos não estão vazios
            if (nome.trim() === '' || telefone.trim() === '') {
                return res.status(400).json({
                    message: "Todos os campos são obrigatórios"
                });
            }

            const resultado = await clienteService.criarCliente(cliente);
            res.status(201).json({
                message: "Cliente criado com sucesso",
                data: resultado
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao criar cliente",
                error: error.message
            });
        }

    },
    atualizarCliente: async (req, res) => {
        const clienteId = Number(req.params.id);
        const { nome, telefone } = req.body;

        const cliente = new Cliente(nome, null, telefone, clienteId);
        
        try {
            // validação simples para garantir que os campos não estão vazios
            if (nome.trim() === '' || telefone.trim() === '') {
                return res.status(400).json({
                    message: "Todos os campos são obrigatórios"
                });
            }

            const resultado = await clienteService.atualizarCliente(cliente);

            if (resultado.affectedRows === 0) {
                throw new Error("Cliente não encontrado");
            }
            res.status(200).json({
                message: "Cliente atualizado com sucesso",
                data: resultado
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao atualizar cliente",
                error: error.message
            });
        }
        
    }
};

export default clienteController;