class Livros {

    #id;
    #titulo;
    #id_autor;
    #ano_publicacao;
    #id_editora;

    constructor(titulo, id_autor, ano_publicacao, id_editora, id = null) {
        this.#id = id;
        this.#titulo = titulo;
        this.#id_autor = id_autor;
        this.#ano_publicacao = ano_publicacao;
        this.#id_editora = id_editora;
    }

    // Getters
    get id() {
        return this.#id;
    }

    get titulo() {
        return this.#titulo;
    }

    get id_autor() {
        return this.#id_autor;
    }

    get ano_publicacao() {
        return this.#ano_publicacao;
    }

    get id_editora() {
        return this.#id_editora;
    }


    // Setters
    set titulo(newTitulo) {
        this.#titulo = newTitulo;
    }

    set id_autor(newIdAutor) {
        this.#id_autor = newIdAutor;
    }

    set ano_publicacao(newAnoPublicacao) {
        this.#ano_publicacao = newAnoPublicacao;
    }

    set id_editora(newIdEditora) {
        this.#id_editora = newIdEditora;
    }
}

export default Livros;

