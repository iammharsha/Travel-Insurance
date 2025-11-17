import { Transform } from 'class-transformer';
import {
    IsEmail,
    IsNotEmpty,
    IsOptional,
    IsString,
    Matches,
} from 'class-validator';
import { Gender } from '../../constants/constants';

export class CreateCustomerDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @Transform(({ value }) => (value ?? '').toString())
    @Matches(/^01\d{7,9}$/, {
        message: 'Mobile No must start with 01 and contain between 9 and 11 digits',
    })
    mobile: string;

    @Transform(({ value }) => (value ?? '').toString())
    @Matches(/^\d{12}$/, { message: 'NRIC must contain exactly 12 digits' })
    nric: string;

    @IsEmail({}, { message: 'Please enter a valid email address' })
    email: string;

    @IsString()
    @IsNotEmpty()
    addressLine1: string;

    @IsOptional()
    @IsString()
    addressLine2?: string;

    @Transform(({ value }) => (value ?? '').toString())
    @Matches(/^\d{5}$/, { message: 'Postcode must be a 5 digit number' })
    postcode: string;
}

export type CreateCustomerWithDerivedDto = CreateCustomerDto & {
    nric: string;
    dateOfBirth: Date;
    gender: Gender;
};
