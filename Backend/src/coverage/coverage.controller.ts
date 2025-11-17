import { Controller, Get } from '@nestjs/common';
import { CoverageService } from './coverage.service';
import { CoverageAreaDto } from './dto/coverage-area.dto';

@Controller('coverage')
export class CoverageController {
    constructor(private readonly coverageService: CoverageService) {}

    @Get('/')
    async getCoverageAreaList(): Promise<CoverageAreaDto[]> {
        return this.coverageService.findAllWithArea();
    }
}
