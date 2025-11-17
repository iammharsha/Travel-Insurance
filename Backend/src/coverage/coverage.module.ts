import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Coverage } from './entities/coverage.entity';
import { CoverageController } from './coverage.controller';
import { CoverageService } from './coverage.service';
import { CoverageArea } from './entities/coverage-area.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Coverage, CoverageArea])],
  controllers: [CoverageController],
  providers: [CoverageService],
})
export class CoverageModule {}
