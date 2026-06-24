import { Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn, Column, Index } from 'typeorm';
import { Vehicle } from './vehicle.entity';
import { Driver } from './driver.entity';
import { AssignmentStatus } from '../types/assignment-status';

@Entity('assignments')
@Index(['status', 'startDate'])
@Index(['vehicle', 'status'])
@Index(['driver', 'status'])
export class Assignment {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => Vehicle, (vehicle) => vehicle.assignments)
  @JoinColumn({ name: 'vehicle_id' })
  vehicle!: Vehicle;

  @ManyToOne(() => Driver, (driver) => driver.assignments)
  @JoinColumn({ name: 'driver_id' })
  driver!: Driver;

  @Column({ type: 'datetime' })
  startDate!: Date;

  @Column({ type: 'datetime', nullable: true })
  endDate?: Date;

  @Column({ nullable: true })
  reason?: string;

  @Column({
    type: 'simple-enum',
    enum: AssignmentStatus,
    default: AssignmentStatus.ACTIVE,
  })
  status!: AssignmentStatus;
}