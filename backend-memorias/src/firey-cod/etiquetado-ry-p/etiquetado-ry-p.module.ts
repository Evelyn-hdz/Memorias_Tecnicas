// src/telecomunicaciones/etiquetado-r-yp/etiquetado-r-yp.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EtiquetadoRyP } from './entities/etiquetado-ry-p.entity';
import { EtiquetadoRyPService } from './etiquetado-ry-p.service';
import { EtiquetadoRyPController } from './etiquetado-ry-p.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EtiquetadoRyP, Sucursal])],
  controllers: [EtiquetadoRyPController],
  providers: [EtiquetadoRyPService],
  exports: [TypeOrmModule, EtiquetadoRyPService],
})
export class EtiquetadoRyPModule {}
