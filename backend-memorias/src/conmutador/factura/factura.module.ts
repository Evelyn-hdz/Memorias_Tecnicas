// src/telecomunicaciones/facturas_conmutador/facturas_conmutador.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FacturaConmutador } from './entities/factura.entity';
import { FacturasConmutadorService } from './factura.service';
import { FacturasConmutadorController } from './factura.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FacturaConmutador, Sucursal])],
  controllers: [FacturasConmutadorController],
  providers: [FacturasConmutadorService],
  exports: [TypeOrmModule, FacturasConmutadorService],
})
export class FacturasConmutadorModule {}
