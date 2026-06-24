import { AppDataSource } from '../db/database';
import { BusinessRuleError } from '../errors/BusinessRuleError';
import { NotFoundError } from '../errors/NotFoundError';
import { Assignment } from '../models/assignment.entity';
import { Vehicle } from '../models/vehicle.entity';
import { VehicleRepository } from '../repositories/vehicle.repository';
import { AssignmentStatus } from '../types/assignment-status';

export class VehicleService {

  constructor(    private readonly vehicleRepository = new VehicleRepository
  )
  { }

  async create(data: Partial<Vehicle>): Promise<Vehicle> {
    return this.vehicleRepository.create(data);
  }

  async findById(id: string): Promise<Vehicle> {
    const vehicle = await this.vehicleRepository.findById(id);
    if (!vehicle) throw new NotFoundError('Vehicle');
    return vehicle;
  }

  async findAll(): Promise<Vehicle[]> {
    return this.vehicleRepository.findAll();
  }

  async update(id: string, data: Partial<Vehicle>): Promise<Vehicle> {
    const vehicle = await this.vehicleRepository.update(id, data);
    if (!vehicle) throw new NotFoundError('Vehicle');
    return vehicle;
  }

  async delete(id: string): Promise<void> {
    const vehicle = await this.vehicleRepository.findById(id);
    if (!vehicle) throw new NotFoundError('Vehicle');

    const activeAssignments = await AppDataSource.getRepository(Assignment).find({
      where: { vehicle: { id }, status: AssignmentStatus.ACTIVE },
    });
    if (activeAssignments.length > 0) {
      throw new BusinessRuleError(409, 'HAS_ACTIVE_ASSIGNMENTS', 'Vehicle has active assignments');
    }

    await this.vehicleRepository.delete(id);
  }
}
