import { Module } from '@nestjs/common';
import { PoliciesService } from './policies.service';
import { PoliciesController } from './policies.controller';
import { Policy } from './entities/policy.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customer } from '../customer/entities/customer.entity';
import { Plan } from '../plan/entities/plan.entity';
import { CoverageArea } from '../coverage/entities/coverage-area.entity';
import { ValidatePolicyPipe } from './pipes/validate-policy.pipe';

@Module({
  imports: [TypeOrmModule.forFeature([Policy, Customer, Plan, CoverageArea])],
  controllers: [PoliciesController],
  providers: [PoliciesService, ValidatePolicyPipe],
})
export class PoliciesModule {}
