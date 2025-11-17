import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { CreateCustomerWithDerivedDto } from './dto/createCustomer.dto';
import { Customer } from './entities/customer.entity';

@Injectable()
export class CustomerService {
	constructor(
		@InjectRepository(Customer)
		private readonly customerModel: Repository<Customer>,
	) {}

	async create(createCustomerDto: CreateCustomerWithDerivedDto) {
		const existingCustomer = await this.customerModel.findOne({
			where: { nric: createCustomerDto.nric },
		});

		const customer = await (existingCustomer
			? this.customerModel.merge(existingCustomer, createCustomerDto)
			: this.customerModel.create(createCustomerDto));

		return await this.customerModel.save(customer);
	}
}
