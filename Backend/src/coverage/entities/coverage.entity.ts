import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { CoverageArea } from './coverage-area.entity';

@Entity()
export class Coverage {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({name: "max_days"})
  maxDays: number;

  @OneToMany(() => CoverageArea, ca => ca.coverage, { eager: true })
  coverageAreas: CoverageArea[];
}