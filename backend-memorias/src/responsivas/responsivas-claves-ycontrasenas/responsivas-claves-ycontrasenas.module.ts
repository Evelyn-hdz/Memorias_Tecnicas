// src/telecomunicaciones/responsivas_claves_ycontrasenas/responsivas_claves_ycontrasenas.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ResponsivasClavesyContrasenasEntity } from './entities/responsivas-claves-ycontrasena.entity';
import { ResponsivasClavesyContrasenasService } from './responsivas-claves-ycontrasenas.service';
import { ResponsivasClavesyContrasenasController } from './responsivas-claves-ycontrasenas.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([ResponsivasClavesyContrasenasEntity, Sucursal]),
  ],
  controllers: [ResponsivasClavesyContrasenasController],
  providers: [ResponsivasClavesyContrasenasService],
  exports: [TypeOrmModule, ResponsivasClavesyContrasenasService],
})
export class ResponsivasClavesyContrasenasModule {}
