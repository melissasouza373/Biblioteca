import { Router } from 'express';
import editoraController from '../controllers/editoraController.js';
// import authMiddleware from "../middlewares/authMiddleware.js";

const editoraRoutes = Router();

editoraRoutes.post('/', editoraController.criar);
editoraRoutes.put('/:id', editoraController.atualizar);
editoraRoutes.delete('/:id', editoraController.deletar);
editoraRoutes.get('/', editoraController.selecionar);
editoraRoutes.get('/:id', editoraController.selecionarPorId);

export default editoraRoutes;