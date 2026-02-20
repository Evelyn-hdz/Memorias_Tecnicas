// src/telecomunicaciones/matriz_licencia/matriz_licencia.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { MatrizLicencia } from './entities/matriz_licencia.entity';
import { MatrizLicenciaService } from './matriz_licencia.service';
import { MatrizLicenciaController } from './matriz_licencia.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MatrizLicencia, Sucursal])],
  controllers: [MatrizLicenciaController],
  providers: [MatrizLicenciaService],
  exports: [TypeOrmModule, MatrizLicenciaService],
})
export class MatrizLicenciaModule {}
