import { Router } from 'express';
import clienteController from '../controllers/clienteController.js';
import authMiddleware from "../middlewares/authMiddleware.js";

const clienteRoutes = Router();

clienteRoutes.post('/', clienteController.criarCliente);
clienteRoutes.put('/:id', authMiddleware, clienteController.atualizarCliente);
clienteRoutes.delete('/:id', authMiddleware, clienteController.removerCliente);
clienteRoutes.get('/', clienteController.recuperarClientes);
clienteRoutes.get('/:id', clienteController.recuperarClientePorId);

export default clienteRoutes;