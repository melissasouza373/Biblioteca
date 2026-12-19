import { Router } from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import autorController from "../controllers/autorController.js";
import userController from "../controllers/userController.js";

const autorRoutes = Router();

autorRoutes.get('/', autorController.selecionar);
autorRoutes.get('/:id', userController.selecionarPorId);
autorRoutes.delete('/:id', authMiddleware, autorController.deletar);
autorRoutes.post('/', autorController.criar);
autorRoutes.put('/:id', authMiddleware, autorController.atualizar);

export default autorRoutes;