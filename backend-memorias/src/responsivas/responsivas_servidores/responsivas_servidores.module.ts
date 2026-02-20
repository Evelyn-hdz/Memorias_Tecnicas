// src/telecomunicaciones/responsivas_servidores/responsivas_servidores.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ResponsivasServidoresEntity } from './entities/responsivas_servidore.entity';
import { ResponsivasServidoresService } from './responsivas_servidores.service';
import { ResponsivasServidoresController } from './responsivas_servidores.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ResponsivasServidoresEntity, Sucursal])],
  controllers: [ResponsivasServidoresController],
  providers: [ResponsivasServidoresService],
  exports: [TypeOrmModule, ResponsivasServidoresService],
})
export class ResponsivasServidoresModule {}
