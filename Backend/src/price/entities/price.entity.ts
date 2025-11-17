import { CoverageArea } from 'src/coverage/entities/coverage-area.entity';
import { Plan } from 'src/plan/entities/plan.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';

@Entity()
export class Price {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Plan, { eager: true })
  @JoinColumn({ name: 'plan_id' })
  plan: Plan;

  @ManyToOne(() => CoverageArea, { eager: true })
  @JoinColumn({ name: 'coverage_area_id' })
  coverageArea: CoverageArea;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number; 
}