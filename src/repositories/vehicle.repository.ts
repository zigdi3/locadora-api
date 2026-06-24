import { AppDataSource } from '../db/database';
import { Vehicle } from '../models/vehicle.entity';
import { Repository } from 'typeorm';

export class VehicleRepository {
  private repo: Repository<Vehicle>;

  constructor() {
    this.repo = AppDataSource.getRepository(Vehicle);
  }

  async create(data: Partial<Vehicle>): Promise<Vehicle> {
    const vehicle = this.repo.create(data);
    return this.repo.save(vehicle);
  }

  async findById(id: string): Promise<Vehicle | null> {
    return this.repo.findOne({ where: { id } });
  }

  async findByLicensePlate(licensePlate: string): Promise<Vehicle | null> {
    return this.repo.findOne({ where: { licensePlate } });
  }

  async findAll(): Promise<Vehicle[]> {
    return this.repo.find();
  }

  async update(id: string, data: Partial<Vehicle>): Promise<Vehicle | null> {
    await this.repo.update(id, data);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}