// src/telecomunicaciones/pruebas_pentascaner/pruebas_pentascaner.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PruebasPentascanerEntity } from './entities/pruebas_pentascaner.entity';
import { PruebasPentascanerService } from './pruebas_pentascaner.service';
import { PruebasPentascanerController } from './pruebas_pentascaner.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PruebasPentascanerEntity, Sucursal])],
  controllers: [PruebasPentascanerController],
  providers: [PruebasPentascanerService],
  exports: [TypeOrmModule, PruebasPentascanerService],
})
export class PruebasPentascanerModule {}
