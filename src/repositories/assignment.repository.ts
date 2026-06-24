import { AppDataSource } from '../db/database';
import { Assignment } from '../models/assignment.entity';
import { AssignmentStatus } from '../types/assignment-status';
import { Repository } from 'typeorm';

export class AssignmentRepository {
  private repo: Repository<Assignment>;

  constructor() {
    this.repo = AppDataSource.getRepository(Assignment);
  }

  async create(data: Partial<Assignment>): Promise<Assignment> {
    const assignment = this.repo.create(data);
    return this.repo.save(assignment);
  }

  async findById(id: string): Promise<Assignment | null> {
    return this.repo.findOne({
      where: { id },
      relations: ['vehicle', 'driver'],
    });
  }

  async findAll(): Promise<Assignment[]> {
    return this.repo.find({ relations: ['vehicle', 'driver'] });
  }

  async findActiveByDriver(driverId: string): Promise<Assignment[]> {
    return this.repo.find({
      where: { driver: { id: driverId }, status: AssignmentStatus.ACTIVE },
      relations: ['vehicle'],
    });
  }

  async findActiveByVehicle(vehicleId: string): Promise<Assignment[]> {
    return this.repo.find({
      where: { vehicle: { id: vehicleId }, status: AssignmentStatus.ACTIVE },
      relations: ['driver'],
    });
  }

  async update(id: string, data: Partial<Assignment>): Promise<Assignment | null> {
    await this.repo.update(id, data);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}