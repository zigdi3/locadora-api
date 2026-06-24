import { Router } from 'express';
import { VehiclesController } from '../../controllers/vehicles.controller';
import { VehicleRepository } from '../../repositories/vehicle.repository';
import { VehicleService } from '../../services/vehicle.service';

const router = Router();

const vehicleRepository = new VehicleRepository();
const vehicleService = new VehicleService(vehicleRepository);
const vehicleController = new VehiclesController(vehicleService);

/**
 * @openapi
 * /vehicles:
 *   post:
 *     tags: [Vehicles]
 *     summary: Create a vehicle
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [licensePlate, color, trademark]
 *             properties:
 *               licensePlate:
 *                 type: string
 *               color:
 *                 type: string
 *               trademark:
 *                 type: string
 *     responses:
 *       201:
 *         description: Vehicle created
 *   get:
 *     tags: [Vehicles]
 *     summary: List all vehicles
 *     responses:
 *       200:
 *         description: Vehicle list
 * /vehicles/{id}:
 *   get:
 *     tags: [Vehicles]
 *     summary: Get vehicle by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Vehicle found
 *   patch:
 *     tags: [Vehicles]
 *     summary: Update vehicle
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               licensePlate:
 *                 type: string
 *               color:
 *                 type: string
 *               trademark:
 *                 type: string
 *     responses:
 *       200:
 *         description: Vehicle updated
 *   delete:
 *     tags: [Vehicles]
 *     summary: Delete vehicle
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Vehicle deleted
 */
router.post('/', (req, res, next) => vehicleController.create(req, res, next));
router.get('/:id', (req, res, next) => vehicleController.getById(req, res, next));
router.get('/', (req, res, next) => vehicleController.list(req, res, next));
router.patch('/:id', (req, res, next) => vehicleController.update(req, res, next));
router.delete('/:id', (req, res, next) => vehicleController.delete(req, res, next));

export default router;
