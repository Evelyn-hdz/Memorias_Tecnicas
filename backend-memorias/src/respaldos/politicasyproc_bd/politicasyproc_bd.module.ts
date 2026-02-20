// src/documentacion/politicasyproc_bd/politicasyproc_bd.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PoliticasyprocBd } from './entities/politicasyproc_bd.entity';
import { PoliticasyprocBdService } from './politicasyproc_bd.service';
import { PoliticasyprocBdController } from './politicasyproc_bd.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PoliticasyprocBd, Sucursal])],
  controllers: [PoliticasyprocBdController],
  providers: [PoliticasyprocBdService],
  exports: [TypeOrmModule, PoliticasyprocBdService],
})
export class PoliticasyprocBdModule {}
