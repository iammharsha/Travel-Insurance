import { Gender } from '../../constants/constants';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Customer {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    mobile: string;

    @Column({ length: 12 })
    nric: string;

    @Column()
    email: string;

    @Column({ name: 'address_line_1' })
    addressLine1: string;

    @Column({ name: 'address_line_2', nullable: true })
    addressLine2?: string;

    @Column()
    postcode: string;

    @Column({ type: 'date', name: 'date_of_birth' })
    dateOfBirth: Date;

    @Column({
        type: 'simple-enum',
        enum: Gender,
    })
    gender: Gender;
}
