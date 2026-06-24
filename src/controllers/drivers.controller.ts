import { Request, Response, NextFunction } from 'express';
import { DriverService } from '../services/driver.service';

const driverService = new DriverService();

export class DriversController {
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const driver = await driverService.create(req.body);
      res.status(201).json(driver);
    } catch (err) {
      next(err);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const driver = await driverService.findById(id);
      res.status(200).json(driver);
    } catch (err) {
      next(err);
    }
  }

  async list(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const drivers = await driverService.findAll();
      res.status(200).json(drivers);
    } catch (err) {
      next(err);
    }
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const driver = await driverService.update(id, req.body);
      res.status(200).json(driver);
    } catch (err) {
      next(err);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      await driverService.delete(id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
}