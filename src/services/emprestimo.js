import emprestimoRepository from "../repositories/emprestimoRepository.js";

const emprestimoService = {
    recuperarEmprestimos: async () => {
        try {
            const resultado = await emprestimoRepository.selecionar();
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar emprestimos: " + error.message);
        }
    },

    recuperarEmprestimoPorId: async (emprestimoId) => {
        try {
            const resultado = await emprestimoRepository.selecionarPorId(emprestimoId);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar emprestimo por ID: " + error.message);
        }
    },
    deletarEmprestimo: async (deletarEmprestimo) => {
        try {
            const resultado = await emprestimoRepository.deletar(deletarEmprestimo);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao remover emprestimo: " + error.message);
        }
    },

    criarEmprestimo: async (criarEmprestimo) => {
        try {
            const resultado = await emprestimoRepository.criar(
                criarEmprestimo.id_cliente,
                criarEmprestimo.id_livro,
                criarEmprestimo.data_emprestimo,
                criarEmprestimo.data_devolucao
            );
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao criar emprestimo: " + error.message);
        }
    },
    atualizarEmprestimo: async (atualizaremprestimo,id) => {        
        try {
             console.log(id,
                atualizaremprestimo.id_cliente,
                atualizaremprestimo.id_livro,
                atualizaremprestimo.data_emprestimo,
                atualizaremprestimo.data_devolucao);
             

            const resultado = await emprestimoRepository.atualizar(
                id,
                atualizaremprestimo.id_cliente,
                atualizaremprestimo.id_livro,
                atualizaremprestimo.data_emprestimo,
                atualizaremprestimo.data_devolucao
            );
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao atualizar emprestimo: " + error.message);
        }
    },
    
};

export default emprestimoService;   
    
