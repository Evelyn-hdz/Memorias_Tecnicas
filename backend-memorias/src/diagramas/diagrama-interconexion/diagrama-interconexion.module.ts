// src/telecomunicaciones/diagrama-interconexion/diagrama_interconexion.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { DiagramaInterconexionEntity } from './entities/diagrama-interconexion.entity';
import { DiagramaInterconexionService } from './diagrama-interconexion.service';
import { DiagramaInterconexionController } from './diagrama-interconexion.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DiagramaInterconexionEntity, Sucursal])],
  controllers: [DiagramaInterconexionController],
  providers: [DiagramaInterconexionService],
  exports: [TypeOrmModule, DiagramaInterconexionService],
})
export class DiagramaInterconexionModule {}
