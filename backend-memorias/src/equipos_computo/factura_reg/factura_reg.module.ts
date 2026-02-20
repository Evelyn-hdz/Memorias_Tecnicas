import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FacturaReg } from './entities/factura_reg.entity';
import { FacturaRegService } from './factura_reg.service';
import { FacturaRegController } from './factura_reg.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FacturaReg, Sucursal])],
  controllers: [FacturaRegController],
  providers: [FacturaRegService],
  exports: [TypeOrmModule, FacturaRegService],
})
export class FacturaRegModule {}
