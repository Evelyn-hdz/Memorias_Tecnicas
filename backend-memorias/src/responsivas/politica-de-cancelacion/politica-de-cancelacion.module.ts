// src/politicas/politica_cancelacion/politica_cancelacion.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PoliticaCancelacion } from './entities/politica-de-cancelacion.entity';
import { PoliticaCancelacionService } from './politica-de-cancelacion.service';
import { PoliticaCancelacionController } from './politica-de-cancelacion.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PoliticaCancelacion, Sucursal])],
  controllers: [PoliticaCancelacionController],
  providers: [PoliticaCancelacionService],
  exports: [TypeOrmModule, PoliticaCancelacionService],
})
export class PoliticaCancelacionModule {}
