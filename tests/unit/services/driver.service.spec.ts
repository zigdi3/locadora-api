import { NotFoundError } from '../../../src/errors/NotFoundError';
import { DriverService } from '../../../src/services/driver.service';

type MockDriverRepository = {
  create: jest.Mock;
  findById: jest.Mock;
  findAll: jest.Mock;
  update: jest.Mock;
  delete: jest.Mock;
};

function createMockRepo(): MockDriverRepository {
  return {
    create: jest.fn(),
    findById: jest.fn(),
    findAll: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };
}

describe('DriverService', () => {
  let service: DriverService;
  let mockRepo: MockDriverRepository;

  beforeEach(() => {
    mockRepo = createMockRepo();
    service = new DriverService(mockRepo as any);
  });

  describe('create', () => {
    it('creates and returns a driver', async () => {
      const data = { name: 'John Doe' };
      const expected = { id: '1', name: 'John Doe' };
      mockRepo.create.mockResolvedValue(expected);

      const result = await service.create(data);

      expect(result).toEqual(expected);
      expect(mockRepo.create).toHaveBeenCalledWith(data);
    });
  });

  describe('findById', () => {
    it('returns a driver when found', async () => {
      const driver = { id: '1', name: 'John Doe' };
      mockRepo.findById.mockResolvedValue(driver);

      const result = await service.findById('1');

      expect(result).toEqual(driver);
      expect(mockRepo.findById).toHaveBeenCalledWith('1');
    });

    it('throws NotFoundError when driver is not found', async () => {
      mockRepo.findById.mockResolvedValue(null);

      await expect(service.findById('1')).rejects.toThrow(NotFoundError);
      await expect(service.findById('1')).rejects.toThrow('Driver not found');
    });
  });

  describe('findAll', () => {
    it('returns all drivers', async () => {
      const drivers = [{ id: '1' }, { id: '2' }];
      mockRepo.findAll.mockResolvedValue(drivers);

      const result = await service.findAll();

      expect(result).toEqual(drivers);
      expect(mockRepo.findAll).toHaveBeenCalled();
    });
  });

  describe('update', () => {
    it('updates and returns the driver', async () => {
      const data = { name: 'Jane Doe' };
      const updated = { id: '1', name: 'Jane Doe' };
      mockRepo.update.mockResolvedValue(updated);

      const result = await service.update('1', data);

      expect(result).toEqual(updated);
      expect(mockRepo.update).toHaveBeenCalledWith('1', data);
    });

    it('throws NotFoundError when driver to update is not found', async () => {
      mockRepo.update.mockResolvedValue(null);

      await expect(service.update('1', { name: 'Jane Doe' })).rejects.toThrow(NotFoundError);
    });
  });

  describe('delete', () => {
    it('deletes a driver', async () => {
      const driver = { id: '1' };
      mockRepo.findById.mockResolvedValue(driver);
      mockRepo.delete.mockResolvedValue(undefined);

      await service.delete('1');

      expect(mockRepo.findById).toHaveBeenCalledWith('1');
      expect(mockRepo.delete).toHaveBeenCalledWith('1');
    });

    it('throws NotFoundError when driver to delete is not found', async () => {
      mockRepo.findById.mockResolvedValue(null);

      await expect(service.delete('1')).rejects.toThrow(NotFoundError);
      expect(mockRepo.delete).not.toHaveBeenCalled();
    });
  });

  });
