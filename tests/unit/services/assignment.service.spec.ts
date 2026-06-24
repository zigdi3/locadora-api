import { AssignmentService } from '../../../src/services/assignment.service';
import { NotFoundError } from '../../../src/errors/NotFoundError';
import { BusinessRuleError } from '../../../src/errors/BusinessRuleError';
import { AssignmentStatus } from '../../../src/types/assignment-status';

type MockRepo = {
  create: jest.Mock;
  findById: jest.Mock;
  findAll: jest.Mock;
  update: jest.Mock;
  delete: jest.Mock;
  findActiveByDriver: jest.Mock;
  findActiveByVehicle: jest.Mock;
};

type MockVehicleRepo = {
  findById: jest.Mock;
};

type MockDriverRepo = {
  findById: jest.Mock;
};

function createMockAssignmentRepo(): MockRepo {
  return {
    create: jest.fn(),
    findById: jest.fn(),
    findAll: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    findActiveByDriver: jest.fn(),
    findActiveByVehicle: jest.fn(),
  };
}

function createMockVehicleRepo(): MockVehicleRepo {
  return { findById: jest.fn() };
}

function createMockDriverRepo(): MockDriverRepo {
  return { findById: jest.fn() };
}

describe('AssignmentService', () => {
  let service: AssignmentService;
  let assignmentRepo: MockRepo;
  let vehicleRepo: MockVehicleRepo;
  let driverRepo: MockDriverRepo;

  beforeEach(() => {
    assignmentRepo = createMockAssignmentRepo();
    vehicleRepo = createMockVehicleRepo();
    driverRepo = createMockDriverRepo();
    service = new AssignmentService(
      assignmentRepo as any,
      vehicleRepo as any,
      driverRepo as any,
    );
  });

  describe('createAssignment', () => {
    const vehicleId = 'v1';
    const driverId = 'd1';
    const startDate = '2025-01-01';
    const vehicle = { id: vehicleId, licensePlate: 'ABC-1234' };
    const driver = { id: driverId, name: 'John' };

    it('creates an assignment with valid data', async () => {
      vehicleRepo.findById.mockResolvedValue(vehicle);
      driverRepo.findById.mockResolvedValue(driver);
      assignmentRepo.findActiveByDriver.mockResolvedValue([]);
      assignmentRepo.findActiveByVehicle.mockResolvedValue([]);
      const created = {
        id: 'a1', vehicle, driver,
        startDate: new Date(startDate),
        reason: 'Work trip',
        status: AssignmentStatus.ACTIVE,
      };
      assignmentRepo.create.mockResolvedValue(created);

      const result = await service.createAssignment(vehicleId, driverId, startDate, 'Work trip');

      expect(result).toEqual(created);
      expect(assignmentRepo.create).toHaveBeenCalledWith({
        vehicle, driver,
        startDate: new Date(startDate),
        reason: 'Work trip',
        status: AssignmentStatus.ACTIVE,
      });
    });

    it('creates an assignment without reason', async () => {
      vehicleRepo.findById.mockResolvedValue(vehicle);
      driverRepo.findById.mockResolvedValue(driver);
      assignmentRepo.findActiveByDriver.mockResolvedValue([]);
      assignmentRepo.findActiveByVehicle.mockResolvedValue([]);
      assignmentRepo.create.mockResolvedValue({ id: 'a1' });

      const result = await service.createAssignment(vehicleId, driverId, startDate);

      expect(result).toBeDefined();
      expect(assignmentRepo.create).toHaveBeenCalledWith(
        expect.objectContaining({ reason: undefined })
      );
    });

    it('throws BusinessRuleError when vehicleId is missing', async () => {
      await expect(service.createAssignment('', driverId, startDate))
        .rejects.toThrow(BusinessRuleError);
    });

    it('throws BusinessRuleError when driverId is missing', async () => {
      await expect(service.createAssignment(vehicleId, '', startDate))
        .rejects.toThrow(BusinessRuleError);
    });

    it('throws BusinessRuleError when startDate is missing', async () => {
      await expect(service.createAssignment(vehicleId, driverId, '' as any))
        .rejects.toThrow(BusinessRuleError);
    });

    it('throws BusinessRuleError for invalid startDate', async () => {
      await expect(service.createAssignment(vehicleId, driverId, 'not-a-date'))
        .rejects.toThrow(BusinessRuleError);
    });

    it('throws NotFoundError when vehicle does not exist', async () => {
      vehicleRepo.findById.mockResolvedValue(null);

      await expect(service.createAssignment(vehicleId, driverId, startDate))
        .rejects.toThrow(NotFoundError);
    });

    it('throws NotFoundError when driver does not exist', async () => {
      vehicleRepo.findById.mockResolvedValue(vehicle);
      driverRepo.findById.mockResolvedValue(null);

      await expect(service.createAssignment(vehicleId, driverId, startDate))
        .rejects.toThrow(NotFoundError);
    });

    it('throws BusinessRuleError when driver has active assignment', async () => {
      vehicleRepo.findById.mockResolvedValue(vehicle);
      driverRepo.findById.mockResolvedValue(driver);
      assignmentRepo.findActiveByDriver.mockResolvedValue([{ id: 'existing' }]);

      await expect(service.createAssignment(vehicleId, driverId, startDate))
        .rejects.toThrow(BusinessRuleError);
    });

    it('throws BusinessRuleError when vehicle has active assignment', async () => {
      vehicleRepo.findById.mockResolvedValue(vehicle);
      driverRepo.findById.mockResolvedValue(driver);
      assignmentRepo.findActiveByDriver.mockResolvedValue([]);
      assignmentRepo.findActiveByVehicle.mockResolvedValue([{ id: 'existing' }]);

      await expect(service.createAssignment(vehicleId, driverId, startDate))
        .rejects.toThrow(BusinessRuleError);
    });
  });

  describe('endSession', () => {
    it('completes an active assignment', async () => {
      const assignment = { id: 'a1', status: AssignmentStatus.ACTIVE };
      assignmentRepo.findById.mockResolvedValue(assignment);
      const updated = { ...assignment, status: AssignmentStatus.COMPLETED, endDate: new Date('2025-06-01') };
      assignmentRepo.update.mockResolvedValue(updated);

      const result = await service.endSession('a1', new Date('2025-06-01'));

      expect(result).toEqual(updated);
      expect(assignmentRepo.update).toHaveBeenCalledWith('a1', {
        endDate: new Date('2025-06-01'),
        status: AssignmentStatus.COMPLETED,
      });
    });

    it('completes an assignment with default endDate when not provided', async () => {
      const assignment = { id: 'a1', status: AssignmentStatus.ACTIVE };
      assignmentRepo.findById.mockResolvedValue(assignment);
      assignmentRepo.update.mockResolvedValue({ ...assignment, status: AssignmentStatus.COMPLETED });

      const result = await service.endSession('a1');

      expect(result).toBeDefined();
      expect(assignmentRepo.update).toHaveBeenCalledWith('a1', {
        endDate: expect.any(Date),
        status: AssignmentStatus.COMPLETED,
      });
    });

    it('throws NotFoundError when assignment does not exist', async () => {
      assignmentRepo.findById.mockResolvedValue(null);

      await expect(service.endSession('nonexistent')).rejects.toThrow(NotFoundError);
    });

    it('throws BusinessRuleError when assignment is already completed', async () => {
      assignmentRepo.findById.mockResolvedValue({ id: 'a1', status: AssignmentStatus.COMPLETED });

      await expect(service.endSession('a1')).rejects.toThrow(BusinessRuleError);
    });

    it('throws NotFoundError when update returns null', async () => {
      assignmentRepo.findById.mockResolvedValue({ id: 'a1', status: AssignmentStatus.ACTIVE });
      assignmentRepo.update.mockResolvedValue(null);

      await expect(service.endSession('a1')).rejects.toThrow(NotFoundError);
    });
  });

  describe('findAll', () => {
    it('returns all assignments', async () => {
      const assignments = [{ id: 'a1' }, { id: 'a2' }];
      assignmentRepo.findAll.mockResolvedValue(assignments);

      const result = await service.findAll();

      expect(result).toEqual(assignments);
      expect(assignmentRepo.findAll).toHaveBeenCalled();
    });
  });

  describe('findById', () => {
    it('returns an assignment when found', async () => {
      const assignment = { id: 'a1' };
      assignmentRepo.findById.mockResolvedValue(assignment);

      const result = await service.findById('a1');

      expect(result).toEqual(assignment);
    });

    it('throws NotFoundError when assignment not found', async () => {
      assignmentRepo.findById.mockResolvedValue(null);

      await expect(service.findById('a1')).rejects.toThrow(NotFoundError);
    });
  });

  describe('delete', () => {
    it('deletes a completed assignment', async () => {
      assignmentRepo.findById.mockResolvedValue({ id: 'a1', status: AssignmentStatus.COMPLETED });
      assignmentRepo.delete.mockResolvedValue(undefined);

      await service.delete('a1');

      expect(assignmentRepo.delete).toHaveBeenCalledWith('a1');
    });

    it('throws NotFoundError when assignment to delete is not found', async () => {
      assignmentRepo.findById.mockResolvedValue(null);

      await expect(service.delete('a1')).rejects.toThrow(NotFoundError);
      expect(assignmentRepo.delete).not.toHaveBeenCalled();
    });

    it('throws BusinessRuleError when assignment is still active', async () => {
      assignmentRepo.findById.mockResolvedValue({ id: 'a1', status: AssignmentStatus.ACTIVE });

      await expect(service.delete('a1')).rejects.toThrow(BusinessRuleError);
      expect(assignmentRepo.delete).not.toHaveBeenCalled();
    });
  });
});