import { DriverRepository } from '../repositories/driver.repository';
import { Driver } from '../models/driver.entity';
import { NotFoundError } from '../errors/NotFoundError';
import { BusinessRuleError } from '../errors/BusinessRuleError';
import { Assignment } from '../models/assignment.entity';
import { AssignmentStatus } from '../types/assignment-status';
import { AppDataSource } from '../db/database';

export class DriverService {
  private repo: DriverRepository;

  constructor() {
    this.repo = new DriverRepository();
  }

  async create(data: Partial<Driver>): Promise<Driver> {
    return this.repo.create(data);
  }

  async findById(id: string): Promise<Driver> {
    const driver = await this.repo.findById(id);
    if (!driver) throw new NotFoundError('Driver');
    return driver;
  }

  async findAll(): Promise<Driver[]> {
    return this.repo.findAll();
  }

  async update(id: string, data: Partial<Driver>): Promise<Driver> {
    const driver = await this.repo.update(id, data);
    if (!driver) throw new NotFoundError('Driver');
    return driver;
  }

  async delete(id: string): Promise<void> {
    const driver = await this.repo.findById(id);
    if (!driver) throw new NotFoundError('Driver');

    const activeAssignments = await AppDataSource.getRepository(Assignment).find({
      where: { driver: { id }, status: AssignmentStatus.ACTIVE },
    });
    if (activeAssignments.length > 0) {
      throw new BusinessRuleError(409, 'HAS_ACTIVE_ASSIGNMENTS', 'Driver has active assignments');
    }

    await this.repo.delete(id);
  }
}