import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Plan } from './entities/plan.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PlanService {
  constructor(
    @InjectRepository(Plan) private readonly planModel: Repository<Plan>,
  ) {}

  async findAll() {
    return await this.planModel.find();
  }
}
