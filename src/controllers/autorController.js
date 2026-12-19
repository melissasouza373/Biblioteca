import Autor from "../models/Autor.js";
import autorService from "../services/autorService.js";
import userService from "../services/userService.js";

const autorController = {
    selecionar: async (req, res) => {
        try {
            const resultado = await autorService.recuperarAutores();

            res.status(200).json({
                message: "Usuários recuperados com sucesso",
                data: resultado
            });
        }
        catch(error){
            console.error(error);
            res.status(500).json({
                message: "Erro ao recuperar autores",
                error: error.message
            });
        }
    },
    selecionarPorId: async (req, res) => {
        const autorId = Number(req.params.id);

        try{
            const autor = await autorService.recuperarAutorPorId(autorId);

            if (!autor) {
                return res.status(404).json({
                    message: "Autor não encontrado"
                });
            }

            res.status(200).json({
                message: "Autor recuperado com sucesso",
                data: autor
            });
        }
        catch(error){
            console.error(error);
            res.status(500).json({
                message: "Erro ao recuperar autor",
                error: error.message
            });
        }
    },
    deletar: async (req, res) => {
        const autorId = Number(req.params.id);

        try {
            const resultado = await autorService.deletarAutor(autorId);

            if (resultado.affectedRows === 0) {
                throw new Error("Autor não encontrado");
            }
            
            res.status(200).json({
                message: "Autor removido com sucesso"
            });
        }
        catch(error){
            console.error(error);
            res.status(500).json({
                message: "Erro ao remover usuário",
                error: error.message
            });
        }
    },
    criar: async (req, res) => {
        const { nome, genero_textual } = req.body;

        const autor = new Autor(nome, genero_textual);

        try{
            // Validação para garantir que nome e genero textual não estejam vazios.
            if (nome.trim() === "" || genero_textual.trim() === ""){
                return res.status(400).json({
                    message: "Nome e gênero textual são obrigatórios"
                });
            }

            const resultado = await autorService.criarAutor(autor);

            res.status(201).json({
                message: "Autor criado com sucesso",
                data: {
                    id: resultado.insertId
                }
            });
        }
        catch(error){
            console.error(error);
            res.status(500).json({
                message: "Erro ao criar usuário",
                error: error.message
            });
        }
    },
    atualizar: async (req, res) => {
        const autorId = Number(req.params.id);
        const { nome, genero_textual } = req.body;

        const autor = new Autor(nome, genero_textual);

        try{
            // Validação para garantir que nome e genero textual não estejam vazios.
            if (nome.trim() === "" || genero_textual.trim() === ""){
                return res.status(400).json({
                    message: "Nome e gênero textual são obrigatórios"
                });
            }

            const resultado = await autorService.atualizarAutor({ id: autorId, nome, genero_textual });

            if (resultado.affectedRows === 0) {
                throw new Error("Autor não encontrado");
            }
            res.status(200).json({
                message: "Autor atualizado com sucesso"
            });
        }
        catch(error){
            console.error(error);
            res.status(500).json({
                message: "Erro ao atualizar autor",
                error: error.message
            });
        }

    }

};

export default autorController;