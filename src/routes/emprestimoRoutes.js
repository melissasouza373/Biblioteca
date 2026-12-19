import { Router } from 'express';
import emprestimoController from '../controllers/emprestimoController.js';

const emprestimoRoutes = Router();

emprestimoRoutes.post('/', emprestimoController.criarEmprestimo);
emprestimoRoutes.put('/:id_emprestimo', emprestimoController.atualizarEmprestimo);
emprestimoRoutes.get('/', emprestimoController.recuperarEmprestimos);
emprestimoRoutes.delete('/:id_emprestimo', emprestimoController.removerEmprestimo);

export default emprestimoRoutes;