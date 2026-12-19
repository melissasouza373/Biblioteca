import pool from '../configs/Database.js';

const emprestimoRepository = {
    selecionar: async () => {
        const sql = 'SELECT id, id_cliente, id_livro, data_emprestimo, data_devolucao FROM emprestimos ORDER BY id DESC;';
        const rows = await pool.execute(sql);
        return rows[0];
    },
    selecionarPorId: async (emprestimoId) => {
        const sql = 'SELECT id, id_cliente, id_livro, data_emprestimo, data_devolucao FROM emprestimos WHERE id = ?;';
        const rows = await pool.execute(sql, [emprestimoId]);
        return rows[0];
    },
    deletar: async (emprestimoId) => {
        const sql = 'DELETE FROM emprestimos WHERE id = ?;';
        const resultado = await pool.execute(sql, [emprestimoId]);
        return resultado[0];
    },
    criar: async (id_cliente, id_livro, data_emprestimo, data_devolucao) => {
        const sql = 'INSERT INTO emprestimos (id_cliente, id_livro, data_emprestimo, data_devolucao) VALUES (?, ?, ?, ?);';
        const resultado = await pool.execute(sql, [id_cliente, id_livro, data_emprestimo, data_devolucao]);
        return resultado[0];
    },
    atualizar: async (emprestimoId, id_cliente, id_livro, data_emprestimo, data_devolucao) => {
        const sql = 'UPDATE emprestimos SET id_cliente = ?, id_livro = ?, data_emprestimo = ?, data_devolucao = ? WHERE id = ?;';
        const resultado = await pool.execute(sql, [id_cliente, id_livro, data_emprestimo, data_devolucao, emprestimoId]);
        return resultado[0];
    }
}

export default emprestimoRepository;