// src/telecomunicaciones/responsivas_equipos_site/responsivas_equipos_site.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ResponsivasEquiposSite } from './entities/responsivas_equipos_site.entity';
import { ResponsivasEquiposSiteService } from './responsivas_equipos_site.service';
import { ResponsivasEquiposSiteController } from './responsivas_equipos_site.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ResponsivasEquiposSite, Sucursal])],
  controllers: [ResponsivasEquiposSiteController],
  providers: [ResponsivasEquiposSiteService],
  exports: [TypeOrmModule, ResponsivasEquiposSiteService],
})
export class ResponsivasEquiposSiteModule {}
