import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlanML } from './entities/plan_ml.entity';
import { PlanMlService } from './plan_ml.service';
import { PlanMlController } from './plan_ml.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PlanML, Sucursal])],
  controllers: [PlanMlController],
  providers: [PlanMlService],
  exports: [TypeOrmModule, PlanMlService],
})
export class PlanMLModule {}
