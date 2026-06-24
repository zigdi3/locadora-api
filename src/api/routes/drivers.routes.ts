import { Router } from 'express';
import { DriversController } from '../../controllers/drivers.controller';
import { DriverRepository } from '../../repositories/driver.repository';
import { DriverService } from '../../services/driver.service';

const router = Router();

const driverRepository = new DriverRepository();
const driverService = new DriverService(driverRepository);
const driverController = new DriversController(driverService);

/**
 * @openapi
 * /drivers:
 *   post:
 *     tags: [Drivers]
 *     summary: Create a driver
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: Driver created
 *   get:
 *     tags: [Drivers]
 *     summary: List all drivers
 *     responses:
 *       200:
 *         description: Driver list
 * /drivers/{id}:
 *   get:
 *     tags: [Drivers]
 *     summary: Get driver by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Driver found
 *   patch:
 *     tags: [Drivers]
 *     summary: Update driver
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
 *               name:
 *                 type: string
 *     responses:
 *       200:
 *         description: Driver updated
 *   delete:
 *     tags: [Drivers]
 *     summary: Delete driver
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Driver deleted
 */
router.post('/', (req, res, next) => driverController.create(req, res, next));
router.get('/:id', (req, res, next) => driverController.getById(req, res, next));
router.get('/', (req, res, next) => driverController.list(req, res, next));
router.patch('/:id', (req, res, next) => driverController.update(req, res, next));
router.delete('/:id', (req, res, next) => driverController.delete(req, res, next));

export default router;
