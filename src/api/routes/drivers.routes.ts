import { Router } from 'express';
import { DriversController } from '../../controllers/drivers.controller';
import { DriverRepository } from '../../repositories/driver.repository';
import { DriverService } from '../../services/driver.service';

const router = Router();

const driverRepository = new DriverRepository();
const driverService = new DriverService(driverRepository);
const driverController = new DriversController(driverService);

router.post('/', (req, res, next) => driverController.create(req, res, next));
router.get('/:id', (req, res, next) => driverController.getById(req, res, next));
router.get('/', (req, res, next) => driverController.list(req, res, next));
router.patch('/:id', (req, res, next) => driverController.update(req, res, next));
router.delete('/:id', (req, res, next) => driverController.delete(req, res, next));

export default router;
