import pool from '../configs/Database.js';

const clienteRepository = {
    selecionar: async () => {
        const sql = 'SELECT id, nome, codigo, telefone FROM clientes ORDER BY id DESC;';
        const rows = await pool.execute(sql);
        return rows[0];
    },
    selecionarPorId: async (clienteId) => {
        const sql = 'SELECT id, nome, codigo, telefone FROM clientes WHERE id = ?;';
        const rows = await pool.execute(sql, [clienteId]);
        return rows[0];
    },
    deletar: async (clienteId) => {
        const sql = 'DELETE FROM clientes WHERE id = ?;';
        const resultado = await pool.execute(sql, [clienteId]);
        return resultado[0];
    },
    criar: async (nome, telefone) => {
        const sql = 'INSERT INTO clientes (nome,telefone) VALUES (?,?);';
        const resultado = await pool.execute(sql, [nome.trim(), telefone.trim()]);
        return resultado[0];
    },
    atualizar: async (clienteId, nome, telefone) => {
        const sql = 'UPDATE clientes SET nome = ?,telefone = ? WHERE id = ?;';
        const resultado = await pool.execute(sql, [nome.trim(), telefone.trim(), clienteId]);
        return resultado[0];
    }
}

export default clienteRepository;
