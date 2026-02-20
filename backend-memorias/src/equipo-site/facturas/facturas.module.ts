// src/telecomunicaciones/facturas_cableado_estruc/facturas_cableado_estruc.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FacturasCableadoEstruc } from './entities/factura.entity';
import { FacturasCableadoEstrucService } from './facturas.service';
import { FacturasCableadoEstrucController } from './facturas.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FacturasCableadoEstruc, Sucursal])],
  controllers: [FacturasCableadoEstrucController],
  providers: [FacturasCableadoEstrucService],
  exports: [TypeOrmModule, FacturasCableadoEstrucService],
})
export class FacturasCableadoEstrucModule {}
