// src/telecomunicaciones/cuentas_office/cuentas_office.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CuentasOffice } from './entities/cuentas_office.entity';
import { CuentasOfficeService } from './cuentas_office.service';
import { CuentasOfficeController } from './cuentas_office.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CuentasOffice, Sucursal])],
  controllers: [CuentasOfficeController],
  providers: [CuentasOfficeService],
  exports: [TypeOrmModule, CuentasOfficeService],
})
export class CuentasOfficeModule {}
