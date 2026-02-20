import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlanDeSustEntity } from './entities/plan-de-sust.entity';
import { PlanDeSustService } from './plan-de-sust.service';
import { PlanDeSustController } from './plan-de-sust.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PlanDeSustEntity, Sucursal])],
  controllers: [PlanDeSustController],
  providers: [PlanDeSustService],
  exports: [TypeOrmModule, PlanDeSustService],
})
export class PlanDeSustModule {}
