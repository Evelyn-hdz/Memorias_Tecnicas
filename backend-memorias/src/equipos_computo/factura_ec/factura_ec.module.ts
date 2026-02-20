import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FacturaEc } from './entities/factura_ec.entity';
import { FacturaEcService } from './factura_ec.service';
import { FacturaEcController } from './factura_ec.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FacturaEc, Sucursal])],
  controllers: [FacturaEcController],
  providers: [FacturaEcService],
  exports: [TypeOrmModule, FacturaEcService],
})
export class FacturaEcModule {}
