import request from 'supertest';
import app from '../../../src/api/index';
import { AppDataSource, initializeDatabase } from '../../../src/db/database';
import { DataSource } from 'typeorm';

describe('Drivers API', () => {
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

  it('[T039] POST /drivers — creates driver', async () => {
    const res = await request(app).post('/drivers').send({
      name: 'John Doe',
    });

    expect(res.status).toBe(201);
    expect(res.body.name).toBe('John Doe');
    expect(res.body.id).toBeDefined();
  });

  it('GET /drivers — lists all drivers', async () => {
    await request(app).post('/drivers').send({ name: 'Alice' });
    await request(app).post('/drivers').send({ name: 'Bob' });

    const res = await request(app).get('/drivers');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
  });

  it('GET /drivers/:id — gets driver by id', async () => {
    const createRes = await request(app).post('/drivers').send({ name: 'John Doe' });

    const res = await request(app).get(`/drivers/${createRes.body.id}`);
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('John Doe');
  });

  it('PATCH /drivers/:id — updates driver', async () => {
    const createRes = await request(app).post('/drivers').send({ name: 'John Doe' });

    const res = await request(app).patch(`/drivers/${createRes.body.id}`).send({ name: 'John Smith' });
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('John Smith');
  });

  it('DELETE /drivers/:id — deletes driver', async () => {
    const createRes = await request(app).post('/drivers').send({ name: 'John Doe' });

    const res = await request(app).delete(`/drivers/${createRes.body.id}`);
    expect(res.status).toBe(204);
  });
});