import { NextFunction, Request, Response } from 'express';
import { VehicleService } from '../services/vehicle.service';


export class VehiclesController {


    constructor(
      private readonly vehicleService:VehicleService,
    )
    { }


  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const vehicle = await this.vehicleService.create(req.body);
      res.status(201).json(vehicle);
    } catch (err) {
      next(err);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const vehicle = await this.vehicleService.findById(id);
      res.status(200).json(vehicle);
    } catch (err) {
      next(err);
    }
  }

  async list(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const vehicles = await this.vehicleService.findAll();
      res.status(200).json(vehicles);
    } catch (err) {
      next(err);
    }
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const vehicle = await this.vehicleService.update(id, req.body);
      res.status(200).json(vehicle);
    } catch (err) {
      next(err);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      await this.vehicleService.delete(id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
}
