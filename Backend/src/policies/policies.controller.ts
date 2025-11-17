import { Body, Controller, Post } from '@nestjs/common';
import { PoliciesService } from './policies.service';
import type {
    CreatePolicyWithEntitiesDto,
} from './dto/createPolicy.dto';
import { ValidatePolicyPipe } from './pipes/validate-policy.pipe';

@Controller('policy')
export class PoliciesController {
    constructor(private readonly policiesService: PoliciesService) {}

    @Post('/')
    async createPolicy(
		@Body(ValidatePolicyPipe)
		createPolicyDto: CreatePolicyWithEntitiesDto,
    ) {
      	return this.policiesService.create(createPolicyDto);
    }
  
}
