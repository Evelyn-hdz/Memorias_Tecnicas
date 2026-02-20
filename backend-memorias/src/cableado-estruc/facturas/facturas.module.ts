// src/telecomunicaciones/facturas/facturas.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Factura } from './entities/factura.entity';
import { FacturasService } from './facturas.service';
import { FacturasController } from './facturas.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Factura, Sucursal])],
  controllers: [FacturasController],
  providers: [FacturasService],
  exports: [TypeOrmModule, FacturasService],
})
export class FacturasModule {}
