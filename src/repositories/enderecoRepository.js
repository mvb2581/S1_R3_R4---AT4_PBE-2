import { connection } from '../configs/Database.js';

const enderecoRepository = {
    criar: async (endereco) => {
        const sql = `INSERT INTO enderecos(id_cliente,cep,logradouro,numero,complemento,bairro,uf,cidade) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
        const values = [
            endereco.id_cliente,
            endereco.cep,
            endereco.logradouro,
            endereco.numero,
            endereco.complemento,
            endereco.bairro,
            endereco.uf,
            endereco.cidade
        ];

        const [rows] = await connection.execute(sql, values);
        return rows;
    },

    editar: async (endereco) => {
        const sql = `
            UPDATE enderecos SET cep = ?, logradouro = ?, numero = ?, complemento = ?, bairro = ?, uf = ?, cidade = ? WHERE id = ?
        `;  

        const values = [
            endereco.cep,
            endereco.logradouro,    
            endereco.numero,
            endereco.complemento,
            endereco.bairro,
            endereco.uf,
            endereco.cidade,
            endereco.id
        ];

        const [rows] = await connection.execute(sql, values);
        return rows;
    },

    selecionar: async () => {
        const sql = `SELECT * FROM enderecos`;
        const [rows] = await connection.execute(sql);
        return rows;
    },

    deletar: async (id) => {
        const sql = `DELETE FROM enderecos WHERE id = ?`;
        const values = [id];
        const [rows] = await connection.execute(sql, values);
        return rows;
    }   
};

export default enderecoRepository;