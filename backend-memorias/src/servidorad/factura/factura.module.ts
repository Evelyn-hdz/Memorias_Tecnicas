import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FacturasServidorAD } from './entities/factura.entity';
import { FacturasServidorADService } from './factura.service';
import { FacturasServidorADController } from './factura.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FacturasServidorAD, Sucursal])],
  controllers: [FacturasServidorADController],
  providers: [FacturasServidorADService],
  exports: [TypeOrmModule, FacturasServidorADService],
})
export class FacturasServidorADModule {}
