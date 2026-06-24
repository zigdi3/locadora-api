import { BusinessRuleError } from '../errors/BusinessRuleError';
import { NotFoundError } from '../errors/NotFoundError';
import { Assignment } from '../models/assignment.entity';
import { AssignmentRepository } from '../repositories/assignment.repository';
import { DriverRepository } from '../repositories/driver.repository';
import { VehicleRepository } from '../repositories/vehicle.repository';
import { AssignmentStatus } from '../types/assignment-status';

export class AssignmentService {

  constructor(
    private readonly assignmentRepository: AssignmentRepository,
    private readonly vehicleRepository: VehicleRepository,
    private readonly driverRepository: DriverRepository
  )
  { }

    async createAssignment(
      vehicleId: string,
      driverId: string,
      startDate: Date | string,
      reason?: string,
    ): Promise<Assignment> {
      if (!vehicleId || !driverId || !startDate) {
        throw new BusinessRuleError(400, 'MISSING_REQUIRED_FIELD', 'vehicleId, driverId, and startDate are required');
      }

      const parsedDate = new Date(startDate);
      if (isNaN(parsedDate.getTime())) {
        throw new BusinessRuleError(400, 'INVALID_DATE_FORMAT', 'startDate must be a valid date');
      }

      const vehicle = await this.vehicleRepository.findById(vehicleId);
      if (!vehicle) throw new NotFoundError('Vehicle');

      const driver = await this.driverRepository.findById(driverId);
      if (!driver) throw new NotFoundError('Driver');

      const activeByDriver = await this.assignmentRepository.findActiveByDriver(driverId);
      if (activeByDriver.length > 0) {
        throw new BusinessRuleError(409, 'DRIVER_HAS_ACTIVE_ASSIGNMENT', 'Driver already has an active assignment');
      }

      const activeByVehicle = await this.assignmentRepository.findActiveByVehicle(vehicleId);
      if (activeByVehicle.length > 0) {
        throw new BusinessRuleError(409, 'VEHICLE_HAS_ACTIVE_ASSIGNMENT', 'Vehicle already has an active driver');
      }

      return this.assignmentRepository.create({
        vehicle,
        driver,
        startDate: parsedDate,
        reason,
        status: AssignmentStatus.ACTIVE,
      });
    }

  async endSession(assignmentId: string, endDate?: Date): Promise<Assignment> {
    const assignment = await this.assignmentRepository.findById(assignmentId);
    if (!assignment) throw new NotFoundError('Assignment');

    if (assignment.status === AssignmentStatus.COMPLETED) {
      throw new BusinessRuleError(409, 'ALREADY_COMPLETED', 'Assignment is already completed');
    }

    const updated = await this.assignmentRepository.update(assignmentId, {
      endDate: endDate || new Date(),
      status: AssignmentStatus.COMPLETED,
    });

    if (!updated) throw new NotFoundError('Assignment');
    return updated;
  }

  async findAll(): Promise<Assignment[]> {
    return this.assignmentRepository.findAll();
  }

  async findById(id: string): Promise<Assignment> {
    const assignment = await this.assignmentRepository.findById(id);
    if (!assignment) throw new NotFoundError('Assignment');
    return assignment;
  }

  async delete(id: string): Promise<void> {
    const assignment = await this.assignmentRepository.findById(id);
    if (!assignment) throw new NotFoundError('Assignment');

    if (assignment.status === AssignmentStatus.ACTIVE) {
      throw new BusinessRuleError(409, 'STILL_ACTIVE', 'There is a active assign. End the session first.');
    }

    await this.assignmentRepository.delete(id);
  }
}
