import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import {
	CreateCustomerDto,
	CreateCustomerWithDerivedDto,
} from '../dto/createCustomer.dto';
import { Gender } from '../../constants/constants';

@Injectable()
export class NricValidationPipe
  implements PipeTransform<CreateCustomerDto, CreateCustomerWithDerivedDto>
{
	transform(value: CreateCustomerDto): CreateCustomerWithDerivedDto {
		if (!value || typeof value !== 'object') {
			throw new BadRequestException('Invalid payload');
		}

		const digitsOnly = String(value.nric ?? '').replace(/\D/g, '');

		if (!digitsOnly) {
			throw new BadRequestException('NRIC is required');
		}

		const normalizedNric = digitsOnly.padStart(12, '0');

		if (normalizedNric.length !== 12) {
			throw new BadRequestException('NRIC must contain exactly 12 digits');
		}

		const yy = parseInt(normalizedNric.substring(0, 2), 10);
		const mm = parseInt(normalizedNric.substring(2, 4), 10);
		const dd = parseInt(normalizedNric.substring(4, 6), 10);

		if (
			Number.isNaN(yy) ||
			Number.isNaN(mm) ||
			Number.isNaN(dd) ||
			mm < 1 ||
			mm > 12 ||
			dd < 1 ||
			dd > 31
		) {
			throw new BadRequestException('NRIC YYMMDD portion is invalid');
		}

		const year = this.deriveYear(yy);
		const dateOfBirth = new Date(Date.UTC(year, mm - 1, dd));

		if (
			dateOfBirth.getUTCFullYear() !== year ||
			dateOfBirth.getUTCMonth() !== mm - 1 ||
			dateOfBirth.getUTCDate() !== dd
		) {
			throw new BadRequestException('NRIC YYMMDD portion is invalid');
		}

		const genderDigit = parseInt(normalizedNric.charAt(11), 10);

		if (Number.isNaN(genderDigit)) {
			throw new BadRequestException('NRIC gender digit is invalid');
		}

		const gender: Gender = genderDigit % 2 === 1 ? Gender.MALE : Gender.FEMALE;

		return {
			...value,
			nric: normalizedNric,
			dateOfBirth,
			gender,
		};
	}

	private deriveYear(yy: number) {
		const currentYear = new Date().getFullYear();
		const currentTwoDigits = currentYear % 100;
		const century = yy <= currentTwoDigits ? 2000 : 1900;
		return century + yy;
	}
}
