class Autor {
    #id;
    #nome;
    #genero_textual  ;  

    constructor(nome, genero_textual, id = null) {
        this.#id = id;
        this.#nome = nome;
        this.#genero_textual = genero_textual;
    }

    // Getters

    get id() {
        return this.#id;
    }

    get nome() {
        return this.#nome;
    }

    get genero_textual() {
        return this.#genero_textual;
    }

    // Setters

    set nome(newnome) {
        this.#nome = newnome;
    }

    set genero_textual(newGenero_textual) {
        this.#genero_textual = newGenero_textual;
    }
}

export default Autor;