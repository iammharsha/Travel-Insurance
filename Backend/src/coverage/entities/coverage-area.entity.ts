import { Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Coverage } from './coverage.entity';
import { Area } from '../../area/entities/area.entity';

@Entity()
export class CoverageArea {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Coverage, coverage => coverage.coverageAreas)
  @JoinColumn({ name: 'coverage_id' })
  coverage: Coverage;

  @ManyToOne(() => Area)
  @JoinColumn({ name: 'area_id' })
  area: Area;
}
