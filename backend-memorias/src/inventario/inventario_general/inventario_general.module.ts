// src/inventario_general/inventario_general.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InventarioGeneral } from './entities/inventario_general.entity';
import { InventarioGeneralService } from './inventario_general.service';
import { InventarioGeneralController } from './inventario_general.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([InventarioGeneral, Sucursal])],
  controllers: [InventarioGeneralController],
  providers: [InventarioGeneralService],
  exports: [TypeOrmModule, InventarioGeneralService],
})
export class InventarioGeneralModule {}
