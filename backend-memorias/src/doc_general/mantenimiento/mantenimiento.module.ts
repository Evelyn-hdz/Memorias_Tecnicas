// src/telecomunicaciones/mantenimiento/mantenimiento.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MantenimientoEntity } from './entities/mantenimiento.entity';
import { MantenimientoService } from './mantenimiento.service';
import { MantenimientoController } from './mantenimiento.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MantenimientoEntity, Sucursal])],
  controllers: [MantenimientoController],
  providers: [MantenimientoService],
  exports: [TypeOrmModule, MantenimientoService],
})
export class MantenimientoModule {}
