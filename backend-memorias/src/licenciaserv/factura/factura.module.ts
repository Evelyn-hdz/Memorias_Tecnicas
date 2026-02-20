import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { FacturaLicenciaServer } from './entities/factura.entity';
import { FacturasLicenciaService } from './factura.service';
import { FacturasLicenciaController } from './factura.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FacturaLicenciaServer, Sucursal])],
  controllers: [FacturasLicenciaController],
  providers: [FacturasLicenciaService],
  exports: [TypeOrmModule, FacturasLicenciaService],
})
export class FacturasLicenciaModule {}
