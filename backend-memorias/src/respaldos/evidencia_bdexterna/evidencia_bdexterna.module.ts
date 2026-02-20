// src/telecomunicaciones/evidencia_bdexterna/evidencia_bdexterna.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EvidenciaBdExterna } from './entities/evidencia_bdexterna.entity';
import { EvidenciaBdExternaService } from './evidencia_bdexterna.service';
import { EvidenciaBdExternaController } from './evidencia_bdexterna.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EvidenciaBdExterna, Sucursal])],
  controllers: [EvidenciaBdExternaController],
  providers: [EvidenciaBdExternaService],
  exports: [TypeOrmModule, EvidenciaBdExternaService],
})
export class EvidenciaBdExternaModule {}
