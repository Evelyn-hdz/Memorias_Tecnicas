// src/telecomunicaciones/diagrama_rack/diagrama_rack.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { DiagramaRackEntity } from './entities/diagrama-rack.entity';
import { DiagramaRackService } from './diagrama-rack.service';
import { DiagramaRackController } from './diagrama-rack.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DiagramaRackEntity, Sucursal])],
  controllers: [DiagramaRackController],
  providers: [DiagramaRackService],
  exports: [TypeOrmModule, DiagramaRackService],
})
export class DiagramaRackModule {}
