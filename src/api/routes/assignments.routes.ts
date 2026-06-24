import { Router } from 'express';
import { AssignmentsController } from '../../controllers/assignments.controller';

const router = Router();
const controller = new AssignmentsController();

router.post('/', (req, res, next) => controller.create(req, res, next));
router.get('/', (req, res, next) => controller.list(req, res, next));
router.patch('/:id/end-session', (req, res, next) => controller.endSession(req, res, next));
router.delete('/:id', (req, res, next) => controller.delete(req, res, next));

export default router;