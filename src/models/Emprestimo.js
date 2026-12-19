class Emprestimo {
    #data_devolucao;
    #data_emprestimo;
    #id_usuario;
    #id_livro;

    constructor(data_emprestimo, id_usuario, id_livro, data_devolucao  = null) {
        this.#data_emprestimo = data_emprestimo;
        this.#id_usuario = id_usuario   ;
        this.#id_livro = id_livro;
        this.#data_devolucao = data_devolucao ;
    }

    // Getters
    get data_emprestimo() {
        return this.#data_emprestimo;
    }

    get id_cliente() {
        return this.#id_usuario;
    }

    get id_livro() {
        return this.#id_livro;
    }

    get data_devolucao() {
        return this.#data_devolucao;
    }   
    // Setters
    set data_emprestimo(newDataEmprestimo) {
        this.#data_emprestimo = newDataEmprestimo;
    }

    set id_usuario(newIdUsuario) {
        this.#id_usuario = newIdUsuario;
    }

    set id_livro(newIdLivro) {
        this.#id_livro = newIdLivro;
    }

    set data_devolucao(newDataDevolucao) {
        this.#data_devolucao = newDataDevolucao;
    }
}

export default Emprestimo;

