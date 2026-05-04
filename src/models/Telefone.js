export class Telefone{
    #id;
    #telefone

    constructor(pTelefone,pId){
        this.#telefone = pTelefone;
        this.#id = pId
    }

    get telefone(){
        return this.#telefone
    }
    set telefone(value){
        this.#validarTelefone(value)
        this.#telefone = value
    }

    get id(){
        return this.#id
    }
    set id(value){
        this.#validarId(value)
        this.#telefone = value
    }

    #validarTelefone(value){
        if(!value || value.trim().length <= 9 ||value.trim().length > 11 ){
            throw new Error('O campo numero é obrigatório e deve ter 11 caracteres')
        }
    }

    #validarId(value){
       if(value && value <= 0){
            throw new Error('O valor do ID não corresponde ao esperado')
        }
    }    

     static criar(dados){
        return new Telefone(dados.telefone,null)
    }

     static editar(dados,id){
        return new Telefone(dados.telefone,id);
    }
}