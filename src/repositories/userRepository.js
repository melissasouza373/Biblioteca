import pool from '../configs/Database.js';

const userRepository = {
    selecionar: async () => {
        const sql = 'SELECT id, nome, email, password FROM usuarios ORDER BY id DESC;';
        const rows = await pool.execute(sql);
        return rows[0];
    },
    selecionarPorId: async (userId) => {
        const sql = 'SELECT id, nome, email, password FROM usuarios WHERE id = ?;';
        const rows = await pool.execute(sql, [userId]);
        return rows[0];
    },
    selecionarPorEmail: async (email) => {
        const sql = 'SELECT id, nome, email, password FROM usuarios WHERE email = ?;';
        const rows = await pool.execute(sql, [email]);
        return rows[0][0];
    },
    deletar: async (userId) => {
        const sql = 'DELETE FROM usuarios WHERE id = ?;';
        const resultado = await pool.execute(sql, [userId]);
        return resultado[0];
    },
    criar: async (nome, email, password) => {
        const sql = 'INSERT INTO usuarios (nome, email, password) VALUES (?, ?, ?);';
        const resultado = await pool.execute(sql, [nome.trim(), email.trim().toLowerCase(), password]);
        return resultado[0];
    },
    atualizar: async (userId, nome, email, password) => {
        const sql = 'UPDATE usuarios SET nome = ?, email = ?, password = ? WHERE id = ?;';
        const resultado = await pool.execute(sql, [nome.trim(), email.trim().toLowerCase(), password, userId]);
        return resultado[0];
    }
}

export default userRepository;