import { Router } from "express";
import pedidoController from "../controllers/pedidoController.js";

const pedidoRoutes = Router();

pedidoRoutes.post("/", pedidoController.criar);
pedidoRoutes.put("/:pedidoId/status", pedidoController.editarStatus);
pedidoRoutes.post("/:pedidoId/itens", pedidoController.adicionarItem);
pedidoRoutes.put("/itens/:id", pedidoController.editarItem);
pedidoRoutes.delete("/itens/:id", pedidoController.excluirItem);
pedidoRoutes.get("/", pedidoController.listarPedidos);
pedidoRoutes.get("/itens/:id", pedidoController.buscarItemPorId);

export default pedidoRoutes;