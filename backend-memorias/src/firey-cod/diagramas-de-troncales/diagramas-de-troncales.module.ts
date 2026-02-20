// src/telecomunicaciones/diagramas-troncales/diagramas_troncales.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DiagramasTroncales } from './entities/diagramas-de-troncale.entity';
import { DiagramasTroncalesService } from './diagramas-de-troncales.service';
import { DiagramasTroncalesController } from './diagramas-de-troncales.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DiagramasTroncales, Sucursal])],
  controllers: [DiagramasTroncalesController],
  providers: [DiagramasTroncalesService],
  exports: [TypeOrmModule, DiagramasTroncalesService],
})
export class DiagramasTroncalesModule {}
