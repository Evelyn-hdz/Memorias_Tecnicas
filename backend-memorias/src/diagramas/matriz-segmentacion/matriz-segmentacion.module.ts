// src/telecomunicaciones/matriz_segmentacion/matriz_segmentacion.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MatrizSegmentacionEntity } from './entities/matriz-segmentacion.entity';
import { MatrizSegmentacionService } from './matriz-segmentacion.service';
import { MatrizSegmentacionController } from './matriz-segmentacion.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MatrizSegmentacionEntity, Sucursal])],
  controllers: [MatrizSegmentacionController],
  providers: [MatrizSegmentacionService],
  exports: [TypeOrmModule, MatrizSegmentacionService],
})
export class MatrizSegmentacionModule {}
