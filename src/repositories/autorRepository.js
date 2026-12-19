import pool from '../configs/Database.js';

const autorRepository = {
    selecionar: async () => {
        const sql = 'SELECT id, nome, genero_textual FROM autores ORDER BY id DESC;';
        const rows = await pool.execute(sql);
        return rows[0];
    },
    selecionarPorId: async (autorId) => {
        const sql = 'SELECT id, nome, genero_textual FROM  autores WHERE id = ?;';
        const rows = await pool.execute(sql, [autorId]);
        return rows[0];
    },
    deletar: async (autorId) => {
        const sql = 'DELETE FROM autores WHERE id = ?;';
        const resultado = await pool.execute(sql, [autorId]);
        return resultado[0];
    },
    criar: async (nome, genero_textual) => {
        const sql = 'INSERT INTO autores (nome, genero_textual) VALUES (?, ?);';
        const resultado = await pool.execute(sql, [nome.trim(), genero_textual.trim()]);
        return resultado[0];
    },
    atualizar: async (autorId, nome, genero_textual) => {
        const sql = 'UPDATE autores SET nome = ?, genero_textual = ? WHERE id = ?;';
        const resultado = await pool.execute(sql, [nome.trim(), genero_textual.trim(), autorId]);
        return resultado[0];
    }
}

export default autorRepository;