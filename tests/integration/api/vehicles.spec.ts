import request from 'supertest';
import { DataSource } from 'typeorm';
import app from '../../../src/api/index';
import { AppDataSource, initializeDatabase } from '../../../src/db/database';

describe('Vehicles API', () => {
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

  it('[T038] POST /vehicles — creates vehicle', async () => {
    const res = await request(app).post('/vehicles').send({
      licensePlate: 'ABC-1234',
      color: 'Red',
      make: 'Toyota',
    });

    expect(res.status).toBe(201);
    expect(res.body.licensePlate).toBe('ABC-1234');
    expect(res.body.color).toBe('Red');
    expect(res.body.make).toBe('Toyota');
    expect(res.body.id).toBeDefined();
  });

  it('GET /vehicles — lists all vehicles', async () => {
    await request(app).post('/vehicles').send({ licensePlate: 'GWA-4358', color: 'White', make: 'Fiat' });
    await request(app).post('/vehicles').send({ licensePlate: 'FGW-2183', color: 'Yellow', make: 'Hyundai' });

    const res = await request(app).get('/vehicles');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
  });

  it('GET /vehicles/:id — gets vehicle by id', async () => {
    const createRes = await request(app).post('/vehicles').send({
      licensePlate: 'GWA-4358',
      color: 'White',
      make: 'Fiat',
    });

    const res = await request(app).get(`/vehicles/${createRes.body.id}`);
    expect(res.status).toBe(200);
    expect(res.body.licensePlate).toBe('GWA-4358');
  });

  it('PATCH /vehicles/:id — updates vehicle', async () => {
    const createRes = await request(app).post('/vehicles').send({
      licensePlate: 'FGW-2183',
      color: 'Yellow',
      make: 'Hyundai',
    });

    const res = await request(app).patch(`/vehicles/${createRes.body.id}`).send({ color: 'Blue' });
    expect(res.status).toBe(200);
    expect(res.body.color).toBe('Blue');
  });

  it('DELETE /vehicles/:id — deletes vehicle', async () => {
    const createRes = await request(app).post('/vehicles').send({
      licensePlate: 'GWA-4358',
      color: 'White',
      make: 'Fiat',
    });

    const res = await request(app).delete(`/vehicles/${createRes.body.id}`);
    expect(res.status).toBe(204);
  });
});
