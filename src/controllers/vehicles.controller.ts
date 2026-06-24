import { Request, Response, NextFunction } from 'express';
import { VehicleService } from '../services/vehicle.service';

const vehicleService = new VehicleService();

export class VehiclesController {
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const vehicle = await vehicleService.create(req.body);
      res.status(201).json(vehicle);
    } catch (err) {
      next(err);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const vehicle = await vehicleService.findById(id);
      res.status(200).json(vehicle);
    } catch (err) {
      next(err);
    }
  }

  async list(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const vehicles = await vehicleService.findAll();
      res.status(200).json(vehicles);
    } catch (err) {
      next(err);
    }
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const vehicle = await vehicleService.update(id, req.body);
      res.status(200).json(vehicle);
    } catch (err) {
      next(err);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      await vehicleService.delete(id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
}