import {
	IsDateString,
	IsEnum,
	IsNotEmpty,
	IsNumber,
	IsOptional,
	IsPositive,
	IsString,
} from 'class-validator';
import { CoverageArea } from '../../coverage/entities/coverage-area.entity';
import { Customer } from '../../customer/entities/customer.entity';
import { Plan } from '../../plan/entities/plan.entity';
import { PolicyStatus } from '../entities/policy.entity';

export class CreatePolicyDto {
	@IsNumber()
	@IsPositive()
	customerId: number;

	@IsNumber()
	@IsPositive()
	planId: number;

	@IsNumber()
	@IsPositive()
	coverageAreaId: number;

	@IsDateString()
	startDate: string;

	@IsDateString()
	endDate: string;

	@IsNumber()
	@IsPositive()
	premium: number;

	@IsOptional()
	@IsString()
	@IsNotEmpty()
	policyNumber?: string;

	@IsOptional()
	@IsEnum(PolicyStatus)
	status?: PolicyStatus;
}

export type CreatePolicyWithEntitiesDto = Omit<
	CreatePolicyDto,
	'startDate' | 'endDate'
> & {
	customer: Customer;
	plan: Plan;
	coverageArea: CoverageArea;
	startDate: Date;
	endDate: Date;
};
