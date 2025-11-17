import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Coverage } from './entities/coverage.entity';
import { Repository } from 'typeorm';
import { CoverageAreaDto } from './dto/coverage-area.dto';

@Injectable()
export class CoverageService {
    constructor(
        @InjectRepository(Coverage) private readonly coverageModel: Repository<Coverage>,
    ) {}

    async findAllWithArea(): Promise<CoverageAreaDto[]> {
        const coverages =  await this.coverageModel.find({
            relations: ['coverageAreas', 'coverageAreas.area'],
        });
        return coverages.map(c => (
            {
                id: c.id,
                name: c.name,
                maxDays: c.maxDays,
                areas: c.coverageAreas.map(ca => (
                    {
                        id: ca.area.id,
                        coverageAreaId: ca.id,
                        name: ca.area.name,
                        description: ca.area.description
                    }
                )),
            }
        ));
    }
}
