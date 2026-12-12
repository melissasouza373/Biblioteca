import pool from '../configs/Database.js';

const livrosRepository = {
    selecionar: async () => {
        const sql = `SELECT 
                        l.id, l.ano_publicacao, l.titulo, a.nome AS autor, e.nome AS editora
                    FROM livros AS l
                    INNER JOIN autores AS a 
                        ON l.id_autor = a.id
                    INNER JOIN editoras AS e
                        ON l.id_editora = e.id;`;
        const rows = await pool.execute(sql);
        return rows[0];
    },
    selecionarPorId: async (livroId) => {
        const sql = 'SELECT id, titulo, autor, ano_publicacao, editora FROM livros  WHERE id = ?;';
        const rows = await pool.execute(sql, [livroId]);
        return rows[0];
    },
    selecionarPorTitulo: async (titulo) => {
        const sql = 'SELECT id, titulo, autor, ano_publicacao, editora FROM livros WHERE titulo = ?;';
        const rows = await pool.execute(sql, [titulo.trim()]);
        return rows[0][0];
    },
    deletar: async (livroId) => {
        const sql = 'DELETE FROM livros WHERE id = ?;';
        const resultado = await pool.execute(sql, [livroId]);
        return resultado[0];
    },
    criar: async (titulo, id_autor, ano_publicacao, id_editora) => {
        const sql = 'INSERT INTO livros (titulo, id_autor, ano_publicacao, id_editora) VALUES (?, ?, ?, ?);';
        const resultado = await pool.execute(sql, [titulo.trim(), id_autor, ano_publicacao, id_editora]);
        return resultado[0];
    },
    atualizar: async (livroId, titulo,anoPublicacao) => {
        const sql = 'UPDATE livros SET titulo = ?,ano_publicacao = ? WHERE id = ?;';
        const resultado = await pool.execute(sql, [titulo.trim(), anoPublicacao, livroId]);
        return resultado[0];
    }
}

export default livrosRepository;