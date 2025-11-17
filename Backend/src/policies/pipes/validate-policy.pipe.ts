import {
  BadRequestException,
  Injectable,
  NotFoundException,
  PipeTransform,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePolicyDto, CreatePolicyWithEntitiesDto } from '../dto/createPolicy.dto';
import { Customer } from '../../customer/entities/customer.entity';
import { Plan } from '../../plan/entities/plan.entity';
import { CoverageArea } from '../../coverage/entities/coverage-area.entity';

@Injectable()
export class ValidatePolicyPipe
  	implements PipeTransform<CreatePolicyDto, Promise<CreatePolicyWithEntitiesDto>>
{
	constructor(
		@InjectRepository(Customer)
			private readonly customerRepository: Repository<Customer>,
		@InjectRepository(Plan)
			private readonly planRepository: Repository<Plan>,
		@InjectRepository(CoverageArea)
			private readonly coverageAreaRepository: Repository<CoverageArea>,
	) {}

	async transform(value: CreatePolicyDto): Promise<CreatePolicyWithEntitiesDto> {
		const [customer, plan, coverageArea] = await Promise.all([
			this.customerRepository.findOne({ where: { id: value.customerId } }),
			this.planRepository.findOne({ where: { id: value.planId } }),
			this.coverageAreaRepository.findOne({
				where: { id: value.coverageAreaId },
			}),
		]);

		if (!customer) {
			throw new NotFoundException('Customer not found');
		}

		if (!plan) {
			throw new NotFoundException('Plan not found');
		}

		if (!coverageArea) {
			throw new NotFoundException('Coverage area not found');
		}

		const startDate = new Date(value.startDate);
		const endDate = new Date(value.endDate);

		if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
			throw new BadRequestException('Invalid travel dates');
		}

		if (startDate > endDate) {
			throw new BadRequestException('Start date must be before end date');
		}

		return {
			...value,
			customer,
			plan,
			coverageArea,
			startDate,
			endDate,
		};
	}
}
