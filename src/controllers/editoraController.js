import editoraService from "../services/editoraService.js";
import Editora from "../models/Editora.js";

const editoraController = {
    selecionar: async (req, res) => {
        try {
            const resultado = await editoraService.recuperarEditoras();

            res.status(200).json({
                message: "Usuários recuperados com sucesso",
                data: resultado
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao recuperar usuários",
                error: error.message
            });
        }
    },

    selecionarPorId: async (req, res) => {
        const editoraId = Number(req.params.id);

        try {
            const editora = await editoraService.recuperarEditorasPorId(editoraId);

            if (!usuario) {
                return res.status(404).json({
                    message: "Usuário não encontrado"
                });
            }

            res.status(200).json({
                message: "Usuário recuperado com sucesso",
                data: usuario
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao recuperar usuário",
                error: error.message
            });
        }
    },

    deletar: async (req, res) => {
        const editoraId = Number(req.params.id);

        try {
            const resultado = await editoraService.removerEditora(editoraId);

            if (resultado.affectedRows === 0) {
                throw new Error("Usuário não encontrado");
            }

            res.status(200).json({
                message: "Usuário removido com sucesso"
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao remover usuário",
                error: error.message
            });
        }
    },

    criar: async (req, res) => {
        const { nome, cnpj } = req.body;

        const editora = new Editora(nome, cnpj);

        try {
            // validação simples para garantir que name e email não estejam vazios
            if (nome.trim() === "" || cnpj.trim() === "") {
                return res.status(400).json({
                    message: "Nome e cnpj são obrigatórios"
                });
            }

            const resultado = await editoraService.criarEditora(editora);

            res.status(201).json({
                message: "Usuário criado com sucesso",
                data: {
                    id: resultado.insertId
                }
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao criar usuário",
                error: error.message
            });
        }
    },
    atualizar: async (req, res) => {
        const editoraId = Number(req.params.id);
        const { nome, cnpj } = req.body;
        console.log(nome, cnpj, editoraId);
        
        const editora = new Editora(nome, cnpj, editoraId);

        try {
            // validação simples para garantir que name e email não estejam vazios
            if (nome.trim() === "" || cnpj.trim() === "") {
                return res.status(400).json({
                    message: "Nome, email e senha são obrigatórios"
                });
            }

            const resultado = await editoraService.atualizarEditora(editora);

            if (resultado.affectedRows === 0) {
                throw new Error("Usuário não encontrado");
            }

            res.status(200).json({
                message: "Usuário atualizado com sucesso"
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao atualizar usuário",
                error: error.message
            });
        }
    }
};


export default editoraController;
