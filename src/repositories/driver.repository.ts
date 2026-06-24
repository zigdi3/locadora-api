import { AppDataSource } from '../db/database';
import { Driver } from '../models/driver.entity';
import { Repository } from 'typeorm';

export class DriverRepository {
  private repo: Repository<Driver>;

  constructor() {
    this.repo = AppDataSource.getRepository(Driver);
  }

  async create(data: Partial<Driver>): Promise<Driver> {
    const driver = this.repo.create(data);
    return this.repo.save(driver);
  }

  async findById(id: string): Promise<Driver | null> {
    return this.repo.findOne({ where: { id } });
  }

  async findByName(name: string): Promise<Driver | null> {
    return this.repo.findOne({ where: { name } });
  }

  async findAll(): Promise<Driver[]> {
    return this.repo.find();
  }

  async update(id: string, data: Partial<Driver>): Promise<Driver | null> {
    await this.repo.update(id, data);
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}