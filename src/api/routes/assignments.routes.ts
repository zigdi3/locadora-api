import { Router } from 'express';
import { AssignmentsController } from '../../controllers/assignments.controller';
import { AssignmentRepository } from '../../repositories/assignment.repository';
import { DriverRepository } from '../../repositories/driver.repository';
import { VehicleRepository } from '../../repositories/vehicle.repository';
import { AssignmentService } from '../../services/assignment.service';

const router = Router();

const assignmentRepository = new AssignmentRepository();
const vehicleRepository = new VehicleRepository();
const driverRepository = new DriverRepository();
const assignmentService = new AssignmentService(assignmentRepository, vehicleRepository, driverRepository);
const assignmentController = new AssignmentsController(assignmentService);

router.post('/', (req, res, next) => assignmentController.create(req, res, next));
router.get('/', (req, res, next) => assignmentController.list(req, res, next));
router.patch('/:id/end-session', (req, res, next) => assignmentController.endSession(req, res, next));
router.delete('/:id', (req, res, next) => assignmentController.delete(req, res, next));

export default router;
