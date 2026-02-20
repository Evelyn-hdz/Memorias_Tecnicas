// src/telecomunicaciones/impresoras/impresoras.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Impresora } from './entities/impresora.entity';
import { ImpresorasService } from './impresoras.service';
import { ImpresorasController } from './impresoras.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Impresora, Sucursal])],
  controllers: [ImpresorasController],
  providers: [ImpresorasService],
  exports: [TypeOrmModule, ImpresorasService],
})
export class ImpresorasModule {}
