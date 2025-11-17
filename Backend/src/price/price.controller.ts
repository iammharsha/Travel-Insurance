import { Body, Controller, Get, Query } from '@nestjs/common';
import { PriceService } from './price.service';

@Controller('price')
export class PriceController {
  constructor(private readonly priceService: PriceService) {}

  @Get('/')
  async findByCoverageAreaId(
    @Query('planId') planId: number,
    @Query('coverageAreaId') coverageAreaId: number
  ) {
    return this.priceService.findByPlanAndCoverageArea(planId, coverageAreaId);
  }
}
