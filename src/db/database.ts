import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Assignment, Driver } from '../models';
import { Vehicle } from '../models/vehicle.entity';

const DB_PATH = process.env.DB_PATH || ':memory:';

export const AppDataSource = new DataSource({
  type: 'better-sqlite3',
  database: DB_PATH,
  synchronize: true,
  entities: [Vehicle, Driver, Assignment],
});

export async function initializeDatabase(): Promise<DataSource> {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
  return AppDataSource;
}
