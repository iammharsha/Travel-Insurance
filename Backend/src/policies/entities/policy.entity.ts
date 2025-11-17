import { CoverageArea } from '../../coverage/entities/coverage-area.entity';
import { Customer } from '../../customer/entities/customer.entity';
import { Plan } from '../../plan/entities/plan.entity';
import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';

export enum PolicyStatus {
    PENDING = 'pending',
    ACTIVE = 'active',
    EXPIRED = 'expired',
}

@Entity()
export class Policy {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ name: 'policy_number', unique: true })
    policyNumber: string;

    @ManyToOne(() => Customer, { eager: true })
    @JoinColumn({ name: 'customer_id' })
    customer: Customer;

    @ManyToOne(() => Plan, { eager: true })
    @JoinColumn({ name: 'plan_id' })
    plan: Plan;

    @ManyToOne(() => CoverageArea, { eager: true })
    @JoinColumn({ name: 'coverage_area_id' })
    coverageArea: CoverageArea;

    @Column({ type: 'date', name: 'start_date' })
    startDate: Date;

    @Column({ type: 'date', name: 'end_date' })
    endDate: Date;

    @Column({ type: 'decimal', precision: 10, scale: 2, name: 'premium_amount' })
    premium: number;

    @Column({
        type: 'simple-enum',
        enum: PolicyStatus,
        default: PolicyStatus.PENDING,
    })
    status: PolicyStatus;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;
}
