import emprestimoService from '../services/Emprestimo.js';
import Emprestimo from '../models/Emprestimo.js';




const emprestimoController = {
    recuperarEmprestimos: async (req, res) => {
        try {
            const emprestimos = await emprestimoService.recuperarEmprestimos();
            res.status(200).json({
                message: "Emprestimos recuperados com sucesso",
                data: emprestimos
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao recuperar Emprestimos",
                error: error.message
            });
        }
    },
       
    removerEmprestimo: async (req, res) => {
       const emprestimoId = Number(req.params.id_emprestimo);

        try {
            const resultado = await emprestimoService.deletarEmprestimo(emprestimoId);
            if (resultado.affectedRows === 0) {
                throw new Error("Emprestimo não encontrado");
            }

            res.status(200).json({
                message: "Emprestimo removido com sucesso"
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao remover emprestimo",
                error: error.message
            });
        }
    },
    criarEmprestimo: async (req, res) => {
        const { data_emprestimo, id_cliente, id_livro, data_devolucao} = req.body;

        const emprestimo = new Emprestimo(data_emprestimo, id_cliente, id_livro, data_devolucao);

        try {
            // validação simples para garantir que os campos não estão vazios
            if (data_emprestimo.trim() === '' || data_devolucao.trim() === '') {
                return res.status(400).json({
                    message: "Todos os campos são obrigatórios"
                });
            }

            const resultado = await emprestimoService.criarEmprestimo(emprestimo);
            res.status(201).json({
                message: "Emprestimo criado com sucesso",
                data: resultado
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao criar emprestimo",
                error: error.message
            });
        }

    },
    atualizarEmprestimo: async (req, res) => {
        const emprestimoId = Number(req.params.id_emprestimo);
        const {data_emprestimo, id_cliente, id_livro, data_devolucao } = req.body;

        const emprestimo = new Emprestimo(data_emprestimo, id_cliente, id_livro, data_devolucao);

        try {   
            // validação simples para garantir que os campos não estão vazios
            if (data_emprestimo.trim() === '' || data_devolucao.trim() === '') {
                return res.status(400).json({
                    message: "Todos os campos são obrigatórios"
                });
            }

            const resultado = await emprestimoService.atualizarEmprestimo(emprestimo, emprestimoId);

            if (resultado.affectedRows === 0) {
                throw new Error("Emprestimo não encontrado");
            }
            res.status(200).json({
                message: "Emprestimo atualizado com sucesso",
                data: resultado
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao atualizar emprestimo",
                error: error.message
            });
        }
        
    }
};

export default emprestimoController;