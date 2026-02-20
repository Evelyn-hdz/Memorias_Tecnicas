// src/telecomunicaciones/ficha_tecnica/ficha_tecnica.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FichaTecnica } from './entities/ficha_tecnica.entity';
import { FichaTecnicaService } from './ficha_tecnica.service';
import { FichaTecnicaController } from './ficha_tecnica.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FichaTecnica, Sucursal])],
  controllers: [FichaTecnicaController],
  providers: [FichaTecnicaService],
  exports: [TypeOrmModule, FichaTecnicaService],
})
export class FichaTecnicaModule {}
