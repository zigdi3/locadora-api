import { Repository } from 'typeorm';
import { AppDataSource } from '../db/database';
import { Vehicle } from '../models/vehicle.entity';

export class VehicleRepository {
  constructor(
    private readonly vehicleRepository: Repository<Vehicle> = AppDataSource.getRepository(Vehicle)
  ) { }

  async create(data: Partial<Vehicle>): Promise<Vehicle> {
    const vehicle = this.vehicleRepository.create(data);
    return this.vehicleRepository.save(vehicle);
  }

  async findById(id: string): Promise<Vehicle | null> {
    return this.vehicleRepository.findOne({ where: { id } });
  }

  async findByLicensePlate(licensePlate: string): Promise<Vehicle | null> {
    return this.vehicleRepository.findOne({ where: { licensePlate } });
  }

  async findAll(): Promise<Vehicle[]> {
    return this.vehicleRepository.find();
  }

  async update(id: string, data: Partial<Vehicle>): Promise<Vehicle | null> {
    await this.vehicleRepository.update(id, data);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.vehicleRepository.delete(id);
  }
}
