import { NextFunction, Request, Response } from 'express';
import { DriverService } from '../services/driver.service';


export class DriversController {

  constructor(
    private readonly driverService: DriverService
  )
  { }

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const driver = await this.driverService.create(req.body);
      res.status(201).json(driver);
    } catch (err) {
      next(err);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const driver = await this.driverService.findById(id);
      res.status(200).json(driver);
    } catch (err) {
      next(err);
    }
  }

  async list(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const drivers = await this.driverService.findAll();
      res.status(200).json(drivers);
    } catch (err) {
      next(err);
    }
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const driver = await this.driverService.update(id, req.body);
      res.status(200).json(driver);
    } catch (err) {
      next(err);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      await this.driverService.delete(id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
}
