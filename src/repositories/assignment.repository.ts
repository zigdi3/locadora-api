import { Repository } from 'typeorm';
import { AppDataSource } from '../db/database';
import { Assignment } from '../models/assignment.entity';
import { AssignmentStatus } from '../types/assignment-status';

export class AssignmentRepository {

  constructor( private readonly assignmentRepository: Repository<Assignment> = AppDataSource.getRepository(Assignment)
  )
  { }

  async create(data: Partial<Assignment>): Promise<Assignment> {
    const assignment = this.assignmentRepository.create(data);
    return this.assignmentRepository.save(assignment);
  }

  async findById(id: string): Promise<Assignment | null> {
    return this.assignmentRepository.findOne({
      where: { id },
      relations: ['vehicle', 'driver'],
    });
  }

  async findAll(): Promise<Assignment[]> {
    return this.assignmentRepository.find({ relations: ['vehicle', 'driver'] });
  }

  async findActiveByDriver(driverId: string): Promise<Assignment[]> {
    return this.assignmentRepository.find({
      where: { driver: { id: driverId }, status: AssignmentStatus.ACTIVE },
      relations: ['vehicle'],
    });
  }

  async findActiveByVehicle(vehicleId: string): Promise<Assignment[]> {
    return this.assignmentRepository.find({
      where: { vehicle: { id: vehicleId }, status: AssignmentStatus.ACTIVE },
      relations: ['driver'],
    });
  }

  async update(id: string, data: Partial<Assignment>): Promise<Assignment | null> {
    await this.assignmentRepository.update(id, data);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.assignmentRepository.delete(id);
  }
}
