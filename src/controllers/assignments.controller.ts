import { NextFunction, Request, Response } from 'express';
import { AssignmentService } from '../services/assignment.service';


export class AssignmentsController {

  constructor(

    private readonly assignmentService: AssignmentService,
  ) { }
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { vehicleId, driverId, startDate, reason } = req.body;
      const assignment = await this.assignmentService.createAssignment(vehicleId, driverId, startDate, reason);
      res.status(201).json(assignment);
    } catch (err) {
      next(err);
    }
  }

  async list(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const assignments = await this.assignmentService.findAll();
      res.status(200).json(assignments);
    } catch (err) {
      next(err);
    }
  }

  async endSession(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const { endDate } = req.body;
      const assignment = await this.assignmentService.endSession(id, endDate ? new Date(endDate) : undefined);
      res.status(200).json(assignment);
    } catch (err) {
      next(err);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      await this.assignmentService.delete(id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
}
