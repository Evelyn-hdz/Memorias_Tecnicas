// src/seguridad/politicas_sr/politicas_sr.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PoliticasSr } from './entities/politicas_sr.entity';
import { PoliticasSrService } from './politicas_sr.service';
import { PoliticasSrController } from './politicas_sr.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PoliticasSr, Sucursal])],
  controllers: [PoliticasSrController],
  providers: [PoliticasSrService],
  exports: [TypeOrmModule, PoliticasSrService],
})
export class PoliticasSrModule {}
