import { Controller, Get } from '@nestjs/common';
import { AreaService } from './area.service';
import { Area } from './entities/area.entity';

@Controller('area')
export class AreaController {
  constructor(private readonly areaService: AreaService) {}

  @Get('/')
  async getAll(): Promise<Area[]> {
    return await this.areaService.findAll();
  }
}
