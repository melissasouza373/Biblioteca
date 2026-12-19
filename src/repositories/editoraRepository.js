import pool from '../configs/Database.js';

const userRepository = {
    selecionar: async () => {
        const sql = 'SELECT id, nome, cnpj FROM editoras;';
        const [rows] = await pool.execute(sql);
        return rows;
    },

    selecionarPorId: async (editoraId) => {
        const sql = 'SELECT id, nome, cnpj FROM editoras WHERE id = ?;';
        const rows = await pool.execute(sql, [editoraId]);
        return rows[0];
    },

    selecionarPorNome: async (nome) => {
        const sql = 'SELECT id, nome, cnpj FROM editoras WHERE nome = ?;';
        const rows = await pool.execute(sql, [nome]);
        return rows[0];
    },

    selecionarPorCnpj: async (cnpj) => {
        const sql = 'SELECT id, nome, cnpj FROM editoras WHERE cnpj = ?;';
        const rows = await pool.execute(sql, [cnpj]);
        return rows[0];
    },
    
    deletar: async (editoraId) => {
        const sql = 'DELETE FROM editoras WHERE id = ?;';
        const resultado = await pool.execute(sql, [editoraId]);
        return resultado[0];
    },
    criar: async (nome, cnpj) => {
        const sql = 'INSERT INTO editoras (nome, cnpj) VALUES (?, ?);';
        const resultado = await pool.execute(sql, [nome.trim(), cnpj.trim().toLowerCase()]);
        return resultado[0];
    },
    atualizar: async (editoraId, nome, cnpj) => {
        console.log(nome, cnpj, editoraId);
        
        const sql = 'UPDATE editoras SET nome = ?, cnpj = ? WHERE id = ?;';
        const resultado = await pool.execute(sql, [nome, cnpj, editoraId]);
        return resultado[0];
    }


    
}

export default userRepository;