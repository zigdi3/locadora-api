import { NotFoundError } from '../../../src/errors/NotFoundError';
import { VehicleService } from '../../../src/services/vehicle.service';

type MockVehicleRepository = {
  create: jest.Mock;
  findById: jest.Mock;
  findAll: jest.Mock;
  update: jest.Mock;
  delete: jest.Mock;
};

function createMockRepo(): MockVehicleRepository {
  return {
    create: jest.fn(),
    findById: jest.fn(),
    findAll: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };
}

describe('VehicleService', () => {
  let service: VehicleService;
  let mockRepo: MockVehicleRepository;

  beforeEach(() => {
    mockRepo = createMockRepo();
    service = new VehicleService(mockRepo as any);
  });

  describe('create', () => {
    it('creates and returns a vehicle', async () => {
      const data = { licensePlate: 'ABC-1234', color: 'Red', make: 'Toyota' };
      const expected = { id: '1', ...data };
      mockRepo.create.mockResolvedValue(expected);

      const result = await service.create(data);

      expect(result).toEqual(expected);
      expect(mockRepo.create).toHaveBeenCalledWith(data);
    });
  });

  describe('findById', () => {
    it('returns a vehicle when found', async () => {
      const vehicle = { id: '1', licensePlate: 'ABC-1234' };
      mockRepo.findById.mockResolvedValue(vehicle);

      const result = await service.findById('1');

      expect(result).toEqual(vehicle);
      expect(mockRepo.findById).toHaveBeenCalledWith('1');
    });

    it('throws NotFoundError when vehicle is not found', async () => {
      mockRepo.findById.mockResolvedValue(null);

      await expect(service.findById('1')).rejects.toThrow(NotFoundError);
      await expect(service.findById('1')).rejects.toThrow('Vehicle not found');
    });
  });

  describe('findAll', () => {
    it('returns all vehicles', async () => {
      const vehicles = [{ id: '1' }, { id: '2' }];
      mockRepo.findAll.mockResolvedValue(vehicles);

      const result = await service.findAll();

      expect(result).toEqual(vehicles);
      expect(mockRepo.findAll).toHaveBeenCalled();
    });
  });

  describe('update', () => {
    it('updates and returns the vehicle', async () => {
      const data = { color: 'Blue' };
      const updated = { id: '1', licensePlate: 'ABC-1234', color: 'Blue' };
      mockRepo.update.mockResolvedValue(updated);

      const result = await service.update('1', data);

      expect(result).toEqual(updated);
      expect(mockRepo.update).toHaveBeenCalledWith('1', data);
    });

    it('throws NotFoundError when vehicle to update is not found', async () => {
      mockRepo.update.mockResolvedValue(null);

      await expect(service.update('1', { color: 'Blue' })).rejects.toThrow(NotFoundError);
    });
  });

  describe('delete', () => {
    it('deletes a vehicle with no active assignments', async () => {
      const vehicle = { id: '1' };
      mockRepo.findById.mockResolvedValue(vehicle);
      mockRepo.delete.mockResolvedValue(undefined);

      await service.delete('1');

      expect(mockRepo.findById).toHaveBeenCalledWith('1');
      expect(mockRepo.delete).toHaveBeenCalledWith('1');
    });

    it('throws NotFoundError when vehicle to delete is not found', async () => {
      mockRepo.findById.mockResolvedValue(null);

      await expect(service.delete('1')).rejects.toThrow(NotFoundError);
      expect(mockRepo.delete).not.toHaveBeenCalled();
    });
  });
});
