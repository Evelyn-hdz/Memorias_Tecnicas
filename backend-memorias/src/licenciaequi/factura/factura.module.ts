// src/licencias/facturas/facturas.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Factura } from './entities/factura.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';
import { FacturasService } from './factura.service';
import { FacturasController } from './factura.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Factura, Sucursal])],
  controllers: [FacturasController],
  providers: [FacturasService],
  exports: [TypeOrmModule, FacturasService],
})
export class FacturasModule {}
