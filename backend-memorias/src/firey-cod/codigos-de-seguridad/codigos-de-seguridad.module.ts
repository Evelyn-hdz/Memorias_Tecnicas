// src/telecomunicaciones/codigos-de-seguridad/codigos-de-seguridad.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CodigosDeSeguridadEntity } from './entities/codigos-de-seguridad.entity';
import { CodigosDeSeguridadService } from './codigos-de-seguridad.service';
import { CodigosDeSeguridadController } from './codigos-de-seguridad.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CodigosDeSeguridadEntity, Sucursal])],
  controllers: [CodigosDeSeguridadController],
  providers: [CodigosDeSeguridadService],
  exports: [TypeOrmModule, CodigosDeSeguridadService],
})
export class CodigosDeSeguridadModule {}
