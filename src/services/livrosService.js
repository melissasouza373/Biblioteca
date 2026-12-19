import livrosRepository from "../repositories/livrosRepository.js";

const livrosService = {
    recuperarLivros: async () => {
        try {
            const resultado = await livrosRepository.selecionar();
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar livros: " + error.message);
        }
    },

    recuperarLivrosPorId: async (livroId) => {
        try {
            const resultado = await livrosRepository.selecionarPorId(livroId);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar livro por ID: " + error.message);
        }
    },

    recuperarLivrosPorTitulo: async (titulo) => {
        try {
            const resultado = await livrosRepository.selecionarPorTitulo(titulo);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar livro por título: " + error.message);
        }
    },

    deletarLivro: async (livroId) => {
        try {
            const resultado = await livrosRepository.deletar(livroId);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao remover livro: " + error.message);
        }
    },

    criarLivro: async (livro) => {
        try {
            const resultado = await livrosRepository.criar(
                livro.titulo,
                livro.id_autor,
                livro.ano_publicacao,
                livro.id_editora
            );
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao criar livro: " + error.message);
        }
    },
    atualizarLivros: async (livro) => {        
        try {
            const resultado = await livrosRepository.atualizar(
                livro.id,
                livro.titulo,
                livro.ano_publicacao,
            );
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao atualizar livro: " + error.message);
        }
    }
};

export default livrosService;
