// src/telecomunicaciones/ficha_cableado/ficha_cableado.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FichaCableado } from './entities/ficha-cableado.entity';
import { FichaCableadoService } from './ficha-cableado.service';
import { FichaCableadoController } from './ficha-cableado.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FichaCableado, Sucursal])],
  controllers: [FichaCableadoController],
  providers: [FichaCableadoService],
  exports: [TypeOrmModule, FichaCableadoService],
})
export class FichaCableadoModule {}
