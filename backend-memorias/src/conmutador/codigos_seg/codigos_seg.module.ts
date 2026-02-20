// src/telecomunicaciones/codigo_seg/codigo_seg.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CodigoSegConmutador } from './entities/codigos_seg.entity';
import { CodigoSegService } from './codigos_seg.service';
import { CodigoSegController } from './codigos_seg.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CodigoSegConmutador, Sucursal])],
  controllers: [CodigoSegController],
  providers: [CodigoSegService],
  exports: [TypeOrmModule, CodigoSegService],
})
export class CodigoSegModule {}
