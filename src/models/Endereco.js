export class Endereco {
    #id
    #cep
    #logradouro
    #numero
    #complemento
    #bairro
    #uf
    #cidade

    constructor(pCep, pLogradouro, pNumero, pComplemento, pBairro, pUf, pCidade, pId) {
        this.#cep = pCep
        this.#logradouro = pLogradouro
        this.#numero = pNumero
        this.#complemento = pComplemento
        this.#bairro = pBairro
        this.#uf = pUf
        this.#cidade = pCidade
        this.#id = pId

    }

    get cep() {
        return this.#cep
    }
    set cep(value) {
        return this.#cep
    }

    get logradouro() {
        return this.#logradouro

    }
    set logradouro(value) {
        return this.#logradouro
    }

    get numero() {
        return this.#numero
    }
    set numero(value) {
        this.#validarNumero
        this.#numero = value
    }

    get complemento() {
        return this.#complemento
    }
    set complemento(value) {

        this.#logradouro = value
    }

    get bairro() {
        return this.#bairro
    }
    set bairro(value) {
        return this.#bairro
    }

    get uf() {
        return this.#uf
    }
    set uf(value) {
        return this.#uf
    }

    get cidade() {
        return this.#cidade
    }
    set cidade(value) {
        return this.#cidade
    }

    get id() {
        return this.#id
    }
    set id(value) {
        return this.#id
    }

   #validarNumero(value) {

    if(!value.trim()) {

    }throw new Error('O campo numero deve conter um caracter');
    
}


    static criar(dados) {
        return new Endereco(dados.cep, dados.logadouro, dados.numero, dados.complemento, dados.bairro, dados.uf, dados.cidade, null)
    }

    static editar(dados, id) {
        return new Endereco(dados.cep, dados.logadouro, dados.numero, dados.complemento, dados.bairro, dados.uf, dados.cidade, id)
    }
}



