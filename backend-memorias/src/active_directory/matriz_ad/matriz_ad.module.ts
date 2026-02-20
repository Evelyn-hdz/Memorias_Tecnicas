// src/telecomunicaciones/matriz_ad/matriz_ad.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MatrizAD } from './entities/matriz_ad.entity';
import { MatrizAdService } from './matriz_ad.service';
import { MatrizAdController } from './matriz_ad.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MatrizAD, Sucursal])],
  controllers: [MatrizAdController],
  providers: [MatrizAdService],
  exports: [TypeOrmModule, MatrizAdService],
})
export class MatrizAdModule {}
