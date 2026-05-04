import { connection } from '../configs/Database.js';

const pedidoRepository = {

    
    criar: async (pedido, itens) => {
        const conn = await connection.getConnection();

        try {
            await conn.beginTransaction();

            const sqlPedido = `
                INSERT INTO pedidos (clienteId, subtotal, status)
                VALUES (?, ?, ?)
            `;

            const [rowsPedido] = await conn.execute(sqlPedido, [
                pedido.clienteId,
                pedido.subtotal,
                pedido.status
            ]);

            const pedidoId = rowsPedido.insertId;

            const sqlItem = `
                INSERT INTO itens_pedido (idPedido, idProduto, Quantidade, ValorItem)
                VALUES (?, ?, ?, ?)
            `;

            for (const item of itens) {
                await conn.execute(sqlItem, [
                    pedidoId,
                    item.produtoId,
                    item.quantidade,
                    item.valorItem
                ]);
            }

            await conn.commit();

            return { insertId: pedidoId };

        } catch (error) {
            console.error(error);
            await conn.rollback();
            throw new Error("Erro ao criar pedido");
        } finally {
            conn.release();
        }
    },

    listarPedidos: async () => {
        const sql = `SELECT * FROM pedidos`;
        const [rows] = await connection.execute(sql);
        return rows;
    },

  
    adicionarItem: async (item) => {
        const conn = await connection.getConnection();

        try {
            await conn.beginTransaction();

            const sql = `
                INSERT INTO itens_pedido (idPedido, idProduto, Quantidade, ValorItem)
                VALUES (?, ?, ?, ?)
            `;

            await conn.execute(sql, [
                item.pedidoId,
                item.produtoId,
                item.quantidade,
                item.valorItem
            ]);

            await conn.commit();

        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    },

    buscarItensPorPedido: async (pedidoId) => {
        const sql = `SELECT * FROM itens_pedido WHERE idPedido = ?`;
        const [rows] = await connection.execute(sql, [pedidoId]);
        return rows;
    },

    buscarItemPorId: async (id) => {
        const sql = `SELECT * FROM itens_pedido WHERE id = ?`;
        const [rows] = await connection.execute(sql, [id]);

        if (rows.length === 0) {
            throw new Error("Item não encontrado");
        }

        return rows[0];
    },

    atualizarItem: async (item) => {
        const sql = `
            UPDATE itens_pedido
            SET idProduto = ?, Quantidade = ?, ValorItem = ?
            WHERE id = ?
        `;

        await connection.execute(sql, [
            item.produtoId,
            item.quantidade,
            item.valorItem,
            item.id
        ]);
    },

    excluirItem: async (id) => {
        const sql = `DELETE FROM itens_pedido WHERE id = ?`;
        await connection.execute(sql, [id]);
    },

    atualizarSubtotal: async (pedidoId, subtotal) => {
        const sql = `UPDATE pedidos SET subtotal = ? WHERE id = ?`;
        await connection.execute(sql, [subtotal, pedidoId]);
    },

    atualizarStatus: async (pedidoId, status) => {
        const sql = `UPDATE pedidos SET status = ? WHERE id = ?`;
        await connection.execute(sql, [status, pedidoId]);
    }

};

export default pedidoRepository;