import clienteRepository from "../repositories/clientesRepository.js";
import { limparNumero } from "../utils/limparNumero.js";
import { validarCPF } from "../utils/validarCpf.js";

const clienteController = {

    criar: async (req, res) => {
        try {
            let { nome, cpf, telefone, cep, logradouro,  numero,complemento,bairro, uf, cidade} = req.body;

          
            cpf = limparNumero(cpf);
            telefone = limparNumero(telefone);
            cep = limparNumero(cep);
            numero = limparNumero(numero);

        
            if(!nome || !cpf) {
                return res.status(400).json({ message: "Nome e CPF são obrigatórios" });
            }

            if(!validarCPF(cpf)) {
                return res.status(400).json({ message: "CPF inválido" });
            }

            if(!telefone) {
                return res.status(400).json({ message: "Telefone é obrigatório" });
            }

            if (!cep || !numero || !cidade || !uf) {
                return res.status(400).json({ message: "Dados de endereço incompletos" });
            }

          
            const cliente = { nome, cpf };
            const tel = { telefone };
            const endereco = { cep, logradouro, numero,complemento,bairro, uf,cidade, };

            const resultado = await clienteRepository.criar(cliente, tel, endereco);

            return res.status(201).json({
                mensagem: "Cliente criado com sucesso",
                dados: resultado
            });

        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: "Erro ao criar cliente",
                errorMessage: error.message
            });
        }
    },

    atualizar: async (req, res) => {
        try {
            const id = Number(req.params.id);
            const { cliente, telefone, endereco } = req.body;

            if (isNaN(id)) {
                return res.status(400).json({ message: "ID inválido" });
            }

            if (!cliente?.nome || !cliente?.cpf) {
                return res.status(400).json({ message: "Nome e CPF são obrigatórios" });
            }

            
            cliente.cpf = limparNumero(cliente.cpf);

            if (telefone?.telefone) {
                telefone.telefone = limparNumero(telefone.telefone);
            }

            if (endereco?.cep) {
                endereco.cep = limparNumero(endereco.cep);
            }

            if (endereco?.numero) {
                endereco.numero = limparNumero(endereco.numero);
            }

         
            if (!validarCPF(cliente.cpf)) {
                return res.status(400).json({ message: "CPF inválido" });
            }

            const resultado = await clienteRepository.editar(id, cliente, telefone, endereco);

            return res.status(200).json({
                mensagem: "Cliente atualizado com sucesso",
                dados: resultado
            });

        } catch (error) {
            
            console.log(error);
            return res.status(500).json({
                message: "Erro ao atualizar cliente",
                errorMessage: error.message
            });
        }
    },

    deletar: async (req, res) => {
        try {
            const id = Number(req.params.id);

            if (isNaN(id)) {
                return res.status(400).json({ message: "ID inválido" });
            }

            const resultado = await clienteRepository.deletar(id);

            return res.status(200).json({
                mensagem: "Cliente deletado com sucesso",
                resultado
            });

        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: "Erro ao deletar cliente",
                errorMessage: error.message
            });
        }
    },

    selecionar: async (req, res) => {
        try {
            const resultado = await clienteRepository.selecionar();

            return res.status(200).json({ resultado });

        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: "Erro ao buscar clientes",
                errorMessage: error.message
            });
        }
    }

};

export default clienteController;

async function consultaCep(cep) {
    try {
        const respApi = await axios.get(`https://viacep.com.br/ws/${cep}/json/`)

        if(respApi.data.erro){
            throw new Error('CEP não encontrado');
            
        }
        return respApi.data
    } catch (error) {
        console.error(error)
        throw new Error("Erro ao buscar o CEP", error.message);
        
    }
}