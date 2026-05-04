import { connection } from "../configs/Database.js";

const telefoneRepository = {
    criar: async (telefone) => {
        const sql = `INSERT INTO telefones (cliente_id, telefone) VALUES (?, ?)`;
        const values = [
            telefone.cliente_id,
            telefone.telefone
        ];

        const [rows] = await connection.execute(sql, values);
        return rows;
    },

    editar: async (telefone) => {
        const sql = `
            UPDATE telefones SET telefone = ? WHERE id = ?
        `;

        const values = [
            telefone.telefone ,
            telefone.id 
        ];

        const [rows] = await connection.execute(sql, values);
        return rows;
    },

    selecionar: async () => {
        const sql = `SELECT * FROM telefones`;
        const [rows] = await connection.execute(sql);
        return rows;
    },

    deletar: async (id) => {
        const sql = `DELETE FROM telefones WHERE id = ?`;
        const values = [id];

        const [rows] = await connection.execute(sql, values);
        return rows;
    }
};

export default telefoneRepository;