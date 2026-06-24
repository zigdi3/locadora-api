import request from 'supertest';
import app from '../../../src/api/index';
import { AppDataSource, initializeDatabase } from '../../../src/db/database';
import { DataSource } from 'typeorm';

describe('[T071] Assignment Lifecycle E2E', () => {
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
    const entities = AppDataSource.entityMetadatas;
    for (const entity of entities) {
      const repo = AppDataSource.getRepository(entity.name);
      await repo.clear();
    }
  });

  it('should complete full lifecycle: create vehicle → create driver → assign → end-session → reassign', async () => {
    const vehRes = await request(app).post('/vehicles').send({
      licensePlate: 'CAR-001',
      color: 'Red',
      make: 'Toyota',
    });
    expect(vehRes.status).toBe(201);

    const drvRes = await request(app).post('/drivers').send({ name: 'John Doe' });
    expect(drvRes.status).toBe(201);

    const assignRes = await request(app).post('/assignments').send({
      vehicleId: vehRes.body.id,
      driverId: drvRes.body.id,
      startDate: '2026-06-22T10:00:00Z',
    });
    expect(assignRes.status).toBe(201);
    expect(assignRes.body.status).toBe('ACTIVE');

    const endRes = await request(app).patch(`/assignments/${assignRes.body.id}/end-session`).send({
      endDate: '2026-06-22T18:00:00Z',
    });
    expect(endRes.status).toBe(200);
    expect(endRes.body.status).toBe('COMPLETED');

    const vehRes2 = await request(app).post('/vehicles').send({
      licensePlate: 'CAR-002',
      color: 'Blue',
      make: 'Honda',
    });
    expect(vehRes2.status).toBe(201);

    const reassignRes = await request(app).post('/assignments').send({
      vehicleId: vehRes2.body.id,
      driverId: drvRes.body.id,
      startDate: '2026-06-23T10:00:00Z',
    });
    expect(reassignRes.status).toBe(201);
    expect(reassignRes.body.status).toBe('ACTIVE');
  });
});