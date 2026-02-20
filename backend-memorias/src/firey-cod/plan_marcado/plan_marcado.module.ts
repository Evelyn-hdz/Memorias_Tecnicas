// src/telecomunicaciones/plan_marcado/plan_marcado.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlanMarcado } from './entities/plan_marcado.entity';
import { PlanMarcadoService } from './plan_marcado.service';
import { PlanMarcadoController } from './plan_marcado.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PlanMarcado, Sucursal])],
  controllers: [PlanMarcadoController],
  providers: [PlanMarcadoService],
  exports: [TypeOrmModule, PlanMarcadoService],
})
export class PlanMarcadoModule {}
