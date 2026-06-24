import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Assignment } from './assignment.entity';

@Entity('vehicles')
export class Vehicle {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  licensePlate!: string;

  @Column()
  color!: string;

  @Column()
  make!: string;

  @OneToMany(() => Assignment, (assignment) => assignment.vehicle)
  assignments!: Assignment[];
}