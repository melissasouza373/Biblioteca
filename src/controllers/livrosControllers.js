import livrosService from "../services/livrosService.js";
import Livro from "../models/Livros.js";

const livrosController = {
    selecionar: async (req, res) => {
        try {
            const resultado = await livrosService.recuperarLivros();

            res.status(200).json({
                message: "Livros recuperados com sucesso",
                data: resultado
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao recuperar livros",
                error: error.message
            });
        }
    },

    selecionarPorId: async (req, res) => {
        const livrosId = Number(req.params.id);

        try {
            const livro = await livrosService.recuperarLivrosPorId(livrosId);

            if (!livro) {
                return res.status(404).json({
                    message: "Livro não encontrado"
                });
            }

            res.status(200).json({
                message: "Livro recuperado com sucesso",
                data: livro
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao recuperar livro",
                error: error.message
            });
        }
    },

    deletar: async (req, res) => {
        const livrosId = Number(req.params.id);

        try {
            const resultado = await livrosService.deletarLivro(livrosId);

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    message: "Livro não encontrado"
                });
            }

            res.status(200).json({
                message: "Livro removido com sucesso"
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao remover livro",
                error: error.message
            });
        }
    },

    criar: async (req, res) => {
        try {
            const { titulo, id_autor, ano_publicacao, id_editora } = req.body;

            if (
                !titulo || !id_autor || !ano_publicacao || !id_editora ||
                String(titulo).trim() === "" ||
                String(id_autor).trim() === "" ||
                String(ano_publicacao).trim() === "" ||
                String(id_editora).trim() === ""
            ) {
                return res.status(400).json({
                    message: "Todos os campos são obrigatórios"
                });
            }

            const novoLivro = new Livro(titulo, id_autor, ano_publicacao, id_editora);
            const resultado = await livrosService.criarLivro(novoLivro);

            res.status(201).json({
                message: "Livro criado com sucesso",
                data: {
                    id: resultado.insertId
                }
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao criar livro",
                error: error.message
            });
        }
    },

    atualizar: async (req, res) => {
        const livroId = Number(req.params.id);

        try {
            const { titulo,ano_publicacao} = req.body;

            if (
                !titulo || !ano_publicacao ||
                String(titulo).trim() === "" ||
                String(ano_publicacao).trim() === ""
            ) {
                return res.status(400).json({
                    message: "Todos os campos são obrigatórios"
                });
            }

            const livroAtualizado = new Livro(titulo, null, ano_publicacao, null, livroId);
            const resultado = await livrosService.atualizarLivros(livroAtualizado);

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    message: "Livro não encontrado"
                });
            }

            res.status(200).json({
                message: "Livro atualizado com sucesso"
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao atualizar livro",
                error: error.message
            });
        }
    }
};

export default livrosController;
