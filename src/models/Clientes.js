export class Clientes{
    #id;
    #nome;
    #cpf;
    #dataCad;

    constructor(pNome,pCpf,pId){
        this.#nome = pNome;
        this.#cpf = pCpf;
        this.#id = pId
    }

    get nome(){
        return this.#nome
    }

    set nome(value){
        this.#validarNome(value)
        this.#nome = value
    }

    get cpf(){
        return this.#cpf
    }

    set cpf(value){
        this.#validarCpf(value);
        this.#cpf = value;
    }

    set id(value){
        this.#validarId(value)
        this.#id = value
    }


    #validarNome(value){
        if(!value || value.trim().length < 3 || value.trim().length > 45){
            throw new Error('O campo nome é obrigatório e deve ter de 3 a 45 caracteres')
        }
    }

    #validarCpf(value){
        if(value && (value.trim().length < 11 || value.trim().length > 11)){
            throw new Error('O campo cpf deve conter expecificamente 11 caracteres, nem mais nem menos')
        }
    }

    #validarId(value){
        if(value && value <= 0){
            throw new Error('O valor do ID não corresponde ao esperado')
        }
    }

    static criar(dados){
        return new Clientes(dados.nome,dados.cpf,null)
    }

    static editar(dados,id){
        return new Clientes(dados.nome,dados.cpf,id);
    }
}