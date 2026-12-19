import bcrypt from "bcrypt";
import editoraRepository from "../repositories/editoraRepository.js";   

const editoraService = {
    recuperarEditoras: async (req, res) => {
        try {
            const resultado = await editoraRepository.selecionar();
            return resultado;
        }
        catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar usuário: " + error.message);
        }
    },
    recuperarEditoraPorId: async (editoraId) => {
        try {
            const resultado = await editoraRepository.selecionarPorId(editoraId);
            return resultado;
        }
        catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar usuário por ID: " + error.message);
        }
    },
    recuperarEditoraPorNome: async (nome) => {
        try {
            const resultado = await editoraRepository.selecionarPorNome(nome);
            return resultado;
        }
        catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar usuário por nome: " + error.message);
        }
    },
    removerEditora: async (editoraId) => {
        try {
            const resultado = await editoraRepository.deletar(editoraId);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao remover usuário: " + error.message);
        }
    },
    criarEditora: async (editora) => {
        try {
            const resultado = await editoraRepository.criar(editora.nome, editora.cnpj);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao criar usuário: " + error.message);
        }
    },
    atualizarEditora: async (editora) => {
        try {            
            const resultado = await editoraRepository.atualizar(editora.id, editora.nome, editora.cnpj);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao atualizar usuário: " + error.message);
        }
    },
}

 export default editoraService;