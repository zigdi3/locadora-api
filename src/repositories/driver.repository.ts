import { Repository } from 'typeorm';
import { AppDataSource } from '../db/database';
import { Driver } from '../models/driver.entity';

export class DriverRepository {

  constructor(private readonly driverRepository: Repository<Driver> = AppDataSource.getRepository(Driver)
  )
  { }

  async create(data: Partial<Driver>): Promise<Driver> {
    const driver = this.driverRepository.create(data);
    return this.driverRepository.save(driver);
  }

  async findById(id: string): Promise<Driver | null> {
    return this.driverRepository.findOne({ where: { id } });
  }

  async findByName(name: string): Promise<Driver | null> {
    return this.driverRepository.findOne({ where: { name } });
  }

  async findAll(): Promise<Driver[]> {
    return this.driverRepository.find();
  }

  async update(id: string, data: Partial<Driver>): Promise<Driver | null> {
    await this.driverRepository.update(id, data);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.driverRepository.delete(id);
  }
}
