import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  CreatePolicyDto,
  CreatePolicyWithEntitiesDto,
} from './dto/createPolicy.dto';
import { Policy, PolicyStatus } from './entities/policy.entity';

@Injectable()
export class PoliciesService {
    constructor(
        @InjectRepository(Policy)
        private readonly policyModel: Repository<Policy>,
    ) {}

    async create(createPolicyDto: CreatePolicyWithEntitiesDto) {
        const policy = this.policyModel.create({
            policyNumber:
                this.generatePolicyNumber(createPolicyDto.customer.id),
            customer: createPolicyDto.customer,
            plan: createPolicyDto.plan,
            coverageArea: createPolicyDto.coverageArea,
            startDate: createPolicyDto.startDate,
            endDate: createPolicyDto.endDate,
            premium: createPolicyDto.premium,
            status: createPolicyDto.status ?? PolicyStatus.ACTIVE,
        });

        return this.policyModel.save(policy);
    }

    private generatePolicyNumber(customerId: number) {
        const random = Math.floor(Math.random() * 1_000_000)
            .toString()
            .padStart(6, '0');
        return `POL-${customerId}-${random}`;
    }
}
