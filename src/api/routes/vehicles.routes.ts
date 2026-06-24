import { Router } from 'express';
import { VehiclesController } from '../../controllers/vehicles.controller';
import { VehicleRepository } from '../../repositories/vehicle.repository';
import { VehicleService } from '../../services/vehicle.service';

const router = Router();

const vehicleRepository = new VehicleRepository();
const vehicleService = new VehicleService(vehicleRepository);
const vehicleController = new VehiclesController(vehicleService);

router.post('/', (req, res, next) => vehicleController.create(req, res, next));
router.get('/:id', (req, res, next) => vehicleController.getById(req, res, next));
router.get('/', (req, res, next) => vehicleController.list(req, res, next));
router.patch('/:id', (req, res, next) => vehicleController.update(req, res, next));
router.delete('/:id', (req, res, next) => vehicleController.delete(req, res, next));

export default router;
