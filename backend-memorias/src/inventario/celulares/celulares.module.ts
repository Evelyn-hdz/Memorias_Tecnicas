// src/telecomunicaciones/celulares/celulares.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Celular } from './entities/celulare.entity';
import { CelularesService } from './celulares.service';
import { CelularesController } from './celulares.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Celular, Sucursal])],
  controllers: [CelularesController],
  providers: [CelularesService],
  exports: [TypeOrmModule, CelularesService],
})
export class CelularesModule {}
