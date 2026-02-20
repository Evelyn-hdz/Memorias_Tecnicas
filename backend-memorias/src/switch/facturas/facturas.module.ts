// src/telecomunicaciones/facturas_switch/facturas_switch.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FacturasSwitch } from './entities/factura.entity';
import { FacturasSwitchService } from './facturas.service';
import { FacturasSwitchController } from './facturas.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FacturasSwitch, Sucursal])],
  controllers: [FacturasSwitchController],
  providers: [FacturasSwitchService],
  exports: [TypeOrmModule, FacturasSwitchService],
})
export class FacturasSwitchModule {}
