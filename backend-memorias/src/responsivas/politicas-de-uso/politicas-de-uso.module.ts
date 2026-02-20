// src/telecomunicaciones/politica_uso/politica_uso.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PoliticaUso } from './entities/politicas-de-uso.entity';
import { PoliticaUsoService } from './politicas-de-uso.service';
import { PoliticaUsoController } from './politicas-de-uso.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PoliticaUso, Sucursal])],
  controllers: [PoliticaUsoController],
  providers: [PoliticaUsoService],
  exports: [TypeOrmModule, PoliticaUsoService],
})
export class PoliticaUsoModule {}
