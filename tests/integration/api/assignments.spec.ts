import request from 'supertest';
import app from '../../../src/api/index';
import { AppDataSource, initializeDatabase } from '../../../src/db/database';
import { DataSource } from 'typeorm';

describe('Assignments API', () => {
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

  async function createVehicleAndDriver() {
    const vehRes = await request(app).post('/vehicles').send({
      licensePlate: 'ABC-123',
      color: 'Red',
      make: 'Toyota',
    });
    const drvRes = await request(app).post('/drivers').send({
      name: 'John Doe',
    });
    return { vehicle: vehRes.body, driver: drvRes.body };
  }

  it('[T018] POST /assignments — should return 201 with ACTIVE status', async () => {
    const { vehicle, driver } = await createVehicleAndDriver();

    const res = await request(app).post('/assignments').send({
      vehicleId: vehicle.id,
      driverId: driver.id,
      startDate: '2026-06-22T10:00:00Z',
    });

    expect(res.status).toBe(201);
    expect(res.body.status).toBe('ACTIVE');
  });

  it('[T041] POST /assignments — 409 when driver has ACTIVE assignment', async () => {
    const { vehicle, driver } = await createVehicleAndDriver();

    await request(app).post('/assignments').send({
      vehicleId: vehicle.id,
      driverId: driver.id,
      startDate: '2026-06-22T10:00:00Z',
    });

    const vehRes2 = await request(app).post('/vehicles').send({
      licensePlate: 'XYZ-789',
      color: 'Blue',
      make: 'Honda',
    });

    const res = await request(app).post('/assignments').send({
      vehicleId: vehRes2.body.id,
      driverId: driver.id,
      startDate: '2026-06-22T11:00:00Z',
    });

    expect(res.status).toBe(409);
    expect(res.body.error).toBe('DRIVER_HAS_ACTIVE_ASSIGNMENT');
  });

  it('[T046] POST /assignments — 409 when vehicle has ACTIVE driver', async () => {
    const { vehicle, driver } = await createVehicleAndDriver();

    await request(app).post('/assignments').send({
      vehicleId: vehicle.id,
      driverId: driver.id,
      startDate: '2026-06-22T10:00:00Z',
    });

    const drvRes2 = await request(app).post('/drivers').send({
      name: 'Jane Smith',
    });

    const res = await request(app).post('/assignments').send({
      vehicleId: vehicle.id,
      driverId: drvRes2.body.id,
      startDate: '2026-06-22T11:00:00Z',
    });

    expect(res.status).toBe(409);
    expect(res.body.error).toBe('VEHICLE_HAS_ACTIVE_ASSIGNMENT');
  });

  it('[T050] PATCH /assignments/:id/end-session — allows driver reassignment after end', async () => {
    const { vehicle, driver } = await createVehicleAndDriver();

    const assignRes = await request(app).post('/assignments').send({
      vehicleId: vehicle.id,
      driverId: driver.id,
      startDate: '2026-06-22T10:00:00Z',
    });

    const endRes = await request(app).patch(`/assignments/${assignRes.body.id}/end-session`).send({
      endDate: '2026-06-22T18:00:00Z',
    });
    expect(endRes.status).toBe(200);
    expect(endRes.body.status).toBe('COMPLETED');

    const vehRes2 = await request(app).post('/vehicles').send({
      licensePlate: 'NEW-CAR',
      color: 'Green',
      make: 'Ford',
    });

    const reassignRes = await request(app).post('/assignments').send({
      vehicleId: vehRes2.body.id,
      driverId: driver.id,
      startDate: '2026-06-23T10:00:00Z',
    });
    expect(reassignRes.status).toBe(201);
  });

  it('[T054] PATCH /assignments/:id/end-session — vehicle reassignable after release', async () => {
    const { vehicle, driver } = await createVehicleAndDriver();

    const assignRes = await request(app).post('/assignments').send({
      vehicleId: vehicle.id,
      driverId: driver.id,
      startDate: '2026-06-22T10:00:00Z',
    });

    await request(app).patch(`/assignments/${assignRes.body.id}/end-session`).send({
      endDate: '2026-06-22T18:00:00Z',
    });

    const drvRes2 = await request(app).post('/drivers').send({
      name: 'Jane Smith',
    });

    const reassignRes = await request(app).post('/assignments').send({
      vehicleId: vehicle.id,
      driverId: drvRes2.body.id,
      startDate: '2026-06-23T10:00:00Z',
    });
    expect(reassignRes.status).toBe(201);
  });

  it('[T059] POST /assignments — concurrent attempts, only one succeeds', async () => {
    const { vehicle, driver } = await createVehicleAndDriver();

    const vehRes2 = await request(app).post('/vehicles').send({
      licensePlate: 'CAR2',
      color: 'Blue',
      make: 'Honda',
    });
    const vehRes3 = await request(app).post('/vehicles').send({
      licensePlate: 'CAR3',
      color: 'Green',
      make: 'Ford',
    });

    const promises = [
      request(app).post('/assignments').send({ vehicleId: vehicle.id, driverId: driver.id, startDate: '2026-06-22T10:00:00Z' }),
      request(app).post('/assignments').send({ vehicleId: vehRes2.body.id, driverId: driver.id, startDate: '2026-06-22T10:00:00Z' }),
      request(app).post('/assignments').send({ vehicleId: vehRes3.body.id, driverId: driver.id, startDate: '2026-06-22T10:00:00Z' }),
    ];

    const results = await Promise.all(promises);
    const successes = results.filter((r) => r.status === 201);
    const failures = results.filter((r) => r.status === 409);

    expect(successes).toHaveLength(1);
    expect(failures).toHaveLength(2);
  });

  it('[T060] POST /assignments — rejects INVALID_DATE_FORMAT', async () => {
    const { vehicle, driver } = await createVehicleAndDriver();

    const res = await request(app).post('/assignments').send({
      vehicleId: vehicle.id,
      driverId: driver.id,
      startDate: 'not-a-date',
    });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('INVALID_DATE_FORMAT');
  });

  it('[T061] POST /assignments — rejects MISSING_REQUIRED_FIELD', async () => {
    const res = await request(app).post('/assignments').send({
      startDate: '2026-06-22T10:00:00Z',
    });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('MISSING_REQUIRED_FIELD');
  });

  it('[T062] POST /assignments — rejects VEHICLE_NOT_FOUND', async () => {
    const drvRes = await request(app).post('/drivers').send({ name: 'John' });

    const res = await request(app).post('/assignments').send({
      vehicleId: 'non-existent',
      driverId: drvRes.body.id,
      startDate: '2026-06-22T10:00:00Z',
    });

    expect(res.status).toBe(404);
  });

  it('[T062] POST /assignments — rejects DRIVER_NOT_FOUND', async () => {
    const vehRes = await request(app).post('/vehicles').send({
      licensePlate: 'ABC-123',
      color: 'Red',
      make: 'Toyota',
    });

    const res = await request(app).post('/assignments').send({
      vehicleId: vehRes.body.id,
      driverId: 'non-existent',
      startDate: '2026-06-22T10:00:00Z',
    });

    expect(res.status).toBe(404);
  });
});