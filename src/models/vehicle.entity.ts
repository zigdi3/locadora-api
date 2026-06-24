import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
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
  trademark!: string;

  @OneToMany(() => Assignment, (assignment) => assignment.vehicle)
  assignments!: Assignment[];
}
