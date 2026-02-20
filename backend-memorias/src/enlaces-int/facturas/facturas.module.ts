// src/telecomunicaciones/facturas_enlaces/facturas_enlaces.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FacturaEnlace } from './entities/factura.entity';
import { FacturasEnlacesService } from './facturas.service';
import { FacturasEnlacesController } from './facturas.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FacturaEnlace, Sucursal])],
  controllers: [FacturasEnlacesController],
  providers: [FacturasEnlacesService],
  exports: [TypeOrmModule, FacturasEnlacesService],
})
export class FacturasEnlacesModule {}
