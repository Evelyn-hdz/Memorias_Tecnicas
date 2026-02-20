// src/telecomunicaciones/garantia_servidor_ad/garantia_servidor_ad.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GarantiaServidorAd } from './entities/garantia.entity';
import { GarantiaServidorAdService } from './garantia.service';
import { GarantiaServidorAdController } from './garantia.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([GarantiaServidorAd, Sucursal])],
  controllers: [GarantiaServidorAdController],
  providers: [GarantiaServidorAdService],
  exports: [TypeOrmModule, GarantiaServidorAdService],
})
export class GarantiaServidorAdModule {}
