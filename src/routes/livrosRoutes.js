import { Router } from 'express';
import livrosController from '../controllers/livrosControllers.js';

const livrosRoutes = Router();

livrosRoutes.post('/', livrosController.criar);
livrosRoutes.put('/:id', livrosController.atualizar);
livrosRoutes.delete('/:id', livrosController.deletar);
livrosRoutes.get('/', livrosController.selecionar);
livrosRoutes.get('/:id', livrosController.selecionarPorId);

export default livrosRoutes;