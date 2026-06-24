import { AppDataSource } from '../db/database';
import { BusinessRuleError } from '../errors/BusinessRuleError';
import { NotFoundError } from '../errors/NotFoundError';
import { Assignment } from '../models/assignment.entity';
import { Driver } from '../models/driver.entity';
import { DriverRepository } from '../repositories/driver.repository';
import { AssignmentStatus } from '../types/assignment-status';

export class DriverService {

  constructor(
    private readonly driverRepository: DriverRepository
  )
  { }

  async create(data: Partial<Driver>): Promise<Driver> {
    return this.driverRepository.create(data);
  }

  async findById(id: string): Promise<Driver> {
    const driver = await this.driverRepository.findById(id);
    if (!driver) throw new NotFoundError('Driver');
    return driver;
  }

  async findAll(): Promise<Driver[]> {
    return this.driverRepository.findAll();
  }

  async update(id: string, data: Partial<Driver>): Promise<Driver> {
    const driver = await this.driverRepository.update(id, data);
    if (!driver) throw new NotFoundError('Driver');
    return driver;
  }

  async delete(id: string): Promise<void> {
    const driver = await this.driverRepository.findById(id);
    if (!driver) throw new NotFoundError('Driver');

    const activeAssignments = await AppDataSource.getRepository(Assignment).find({
      where: { driver: { id }, status: AssignmentStatus.ACTIVE },
    });
    if (activeAssignments.length > 0) {
      throw new BusinessRuleError(409, 'HAS_ACTIVE_ASSIGNMENTS', 'Driver has active assignments');
    }

    await this.driverRepository.delete(id);
  }
}
