import { Body, Controller, Post } from '@nestjs/common';
import { CustomerService } from './customer.service';
import {
	CreateCustomerDto,
	CreateCustomerWithDerivedDto,
} from './dto/createCustomer.dto';
import { NricValidationPipe } from './pipes/nric-validation.pipe';

@Controller('customer')
export class CustomerController {
	constructor(private readonly customerService: CustomerService) {}

	@Post('/')
	async create(@Body(NricValidationPipe) createCustomerDto: CreateCustomerDto) {
		return await this.customerService.create(
			createCustomerDto as CreateCustomerWithDerivedDto,
		);
	}
}
