class Editora {

    #id;
    #nome;
    #cnpj;

    constructor(nome, cnpj, id = null){
        this.#id = id;
        this.#nome = nome;
        this.#cnpj = cnpj;
    }

    //Guetters
    get id(){
        return this.#id;
    }

    get nome(){
        return this.#nome;
    }

    get cnpj(){
        return this.#cnpj;
    }

    // Setters
    set id(newId) {
        this.#id = newId
    }
    
    set nome(newNome){
        this.#nome = newNome;
    }

    set cnpj(newCnpj) {
        this.#cnpj = newCnpj;
    }
}

export default Editora;