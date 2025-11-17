import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CoverageModule } from './coverage/coverage.module';
import { AreaModule } from './area/area.module';
import { PlanModule } from './plan/plan.module';
import { PriceModule } from './price/price.module';
import { CustomerModule } from './customer/customer.module';
import { PoliciesModule } from './policies/policies.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db/app.db',  // path *inside* the container / project
      synchronize: true,          // auto-create tables (use migrations in prod)
      autoLoadEntities: true,     // load entities from feature modules
    }),
    CoverageModule,
    AreaModule,
    PlanModule,
    PriceModule,
    CustomerModule,
    PoliciesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
