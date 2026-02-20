import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { FacturasSite } from './entities/factura.entity';
import { FacturasSiteService } from './facturas.service';
import { FacturasSiteController } from './facturas.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FacturasSite, Sucursal])],
  controllers: [FacturasSiteController],
  providers: [FacturasSiteService],
  exports: [TypeOrmModule, FacturasSiteService],
})
export class FacturasSiteModule {}
