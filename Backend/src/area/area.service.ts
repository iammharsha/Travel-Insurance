import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Area } from './entities/area.entity';

@Injectable()
export class AreaService {
    constructor(
        @InjectRepository(Area) private readonly areaModel: Repository<Area>
    ){}

    async findAll(): Promise<Area[]> {
        return await this.areaModel.find();
    }
}
