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

/**
 * @openapi
 * /assignments:
 *   post:
 *     tags: [Assignments]
 *     summary: Create assignment (vehicle ↔ driver)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [vehicleId, driverId, startDate]
 *             properties:
 *               vehicleId:
 *                 type: string
 *               driverId:
 *                 type: string
 *               startDate:
 *                 type: string
 *                 format: date-time
 *               reason:
 *                 type: string
 *     responses:
 *       201:
 *         description: Assignment created
 *   get:
 *     tags: [Assignments]
 *     summary: List all assignments
 *     responses:
 *       200:
 *         description: Assignment list
 * /assignments/{id}:
 *   delete:
 *     tags: [Assignments]
 *     summary: Delete assignment
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Assignment deleted
 * /assignments/{id}/end-session:
 *   patch:
 *     tags: [Assignments]
 *     summary: End an active session
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               endDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       200:
 *         description: Session ended
 */
router.post('/', (req, res, next) => assignmentController.create(req, res, next));
router.get('/', (req, res, next) => assignmentController.list(req, res, next));
router.patch('/:id/end-session', (req, res, next) => assignmentController.endSession(req, res, next));
router.delete('/:id', (req, res, next) => assignmentController.delete(req, res, next));

export default router;
