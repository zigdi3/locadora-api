import { Entity, PrimaryGeneratedColumn, Column, OneToMany, Index } from 'typeorm';
import { Assignment } from './assignment.entity';

@Entity('drivers')
@Index(['name'])
export class Driver {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 200 })
  name!: string;

  @OneToMany(() => Assignment, (assignment) => assignment.driver)
  assignments!: Assignment[];
}