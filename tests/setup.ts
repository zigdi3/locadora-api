import 'reflect-metadata';
import { AppDataSource, initializeDatabase } from '../src/db/database';
import { DataSource } from 'typeorm';

let dataSource: DataSource;

beforeAll(async () => {
  dataSource = await initializeDatabase();
});

afterAll(async () => {
  if (dataSource && dataSource.isInitialized) {
    await dataSource.destroy();
  }
});

beforeEach(async () => {
  const queryRunner = AppDataSource.createQueryRunner();
  await queryRunner.query('DELETE FROM assignments');
  await queryRunner.query('DELETE FROM vehicles');
  await queryRunner.query('DELETE FROM drivers');
  await queryRunner.release();
});

(global as any).describe = global.describe;
(global as any).it = global.it;
(global as any).beforeEach = global.beforeEach;
(global as any).afterEach = global.afterEach;
(global as any).beforeAll = global.beforeAll;
(global as any).afterAll = global.afterAll;
(global as any).test = global.test;
(global as any).expect = global.expect;