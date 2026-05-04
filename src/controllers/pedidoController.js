import pedidoRepository from "../repositories/pedidoRepository.js";
import { ItensPedido } from "../models/ItensPedido.js";

const pedidoController = {

   
    criar: async (req, res) => {
        try {
            const { itens, ...pedido } = req.body;

            if (!itens || itens.length === 0) {
                return res.status(400).json({ error: "Pedido precisa ter itens" });
            }

            const itensPedido = itens.map(item =>
                ItensPedido.criar({
                    pedidoId: null,
                    produtoId: item.idProduto,
                    quantidade: item.quantidade,
                    valorItem: item.valorItem
                })
            );

            const subtotal = ItensPedido.calcularSubTotal(itensPedido);

            await pedidoRepository.criar(
                { ...pedido, subtotal },
                itensPedido
            );

            res.status(201).json({
                message: "Pedido criado com sucesso",
                subtotal
            });

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    listarPedidos: async (req, res) => {
        try {
            const pedidos = await pedidoRepository.listarPedidos();
            res.json(pedidos);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

    
    adicionarItem: async (req, res) => {
        try {
            const { pedidoId } = req.params;
            const { produtoId, quantidade, valorItem } = req.body;

            const item = ItensPedido.criar({
                pedidoId,
                produtoId,
                quantidade,
                valorItem
            });

            await pedidoRepository.adicionarItem(item);

            const itens = await pedidoRepository.buscarItensPorPedido(pedidoId);
            const subtotal = ItensPedido.calcularSubTotal(itens);

            await pedidoRepository.atualizarSubtotal(pedidoId, subtotal);

            res.json({
                message: "Item adicionado com sucesso",
                subtotal
            });

        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

    editarItem: async (req, res) => {
        try {
            const { id } = req.params;
            const { produtoId, quantidade, valorItem } = req.body;

            const itemBanco = await pedidoRepository.buscarItemPorId(id);

            await pedidoRepository.atualizarItem({
                id,
                produtoId,
                quantidade,
                valorItem
            });

            const itens = await pedidoRepository.buscarItensPorPedido(itemBanco.idPedido);
            const subtotal = ItensPedido.calcularSubTotal(itens);

            await pedidoRepository.atualizarSubtotal(itemBanco.idPedido, subtotal);

            res.json({
                message: "Item atualizado com sucesso",
                subtotal
            });

        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

   
    excluirItem: async (req, res) => {
        try {
            const { id } = req.params;

            const itemBanco = await pedidoRepository.buscarItemPorId(id);

            await pedidoRepository.excluirItem(id);

            const itens = await pedidoRepository.buscarItensPorPedido(itemBanco.idPedido);
            const subtotal = ItensPedido.calcularSubTotal(itens);

            await pedidoRepository.atualizarSubtotal(itemBanco.idPedido, subtotal);

            res.json({
                message: "Item excluído com sucesso",
                subtotal
            });

        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

   
    editarStatus: async (req, res) => {
        try {
            const { pedidoId } = req.params;
            const { status } = req.body;

            if (!status) {
                return res.status(400).json({ error: "Status é obrigatório" });
            }

            await pedidoRepository.atualizarStatus(pedidoId, status);

            res.json({ message: "Status atualizado com sucesso" });

        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

   
    buscarItens: async (req, res) => {
        try {
            const { pedidoId } = req.params;

            const itens = await pedidoRepository.buscarItensPorPedido(pedidoId);

            res.json(itens);

        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

    
    buscarItemPorId: async (req, res) => {
        try {
            const { id } = req.params;

            const item = await pedidoRepository.buscarItemPorId(id);

            res.json(item);

        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
};

export default pedidoController;