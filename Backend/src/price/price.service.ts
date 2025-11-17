import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Price } from './entities/price.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PriceService {
    constructor(
        @InjectRepository(Price) private readonly priceModel: Repository<Price>
    ){}

    async findByPlanAndCoverageArea(planId: number, coverageAreaId: number) {
        const priceList = await this.priceModel.find({
            where: {
                plan: { id: planId },
                coverageArea: { id: coverageAreaId }
            }
        });

        return priceList.map(price => ({
            id: price.id,
            planId: price.plan.id,
            planName: price.plan.name,
            coverageAreaId: price.coverageArea.id,
            price: price.price
        }));
    }
}
