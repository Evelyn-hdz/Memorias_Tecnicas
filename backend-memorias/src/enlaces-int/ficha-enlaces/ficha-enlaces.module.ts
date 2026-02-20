// src/telecomunicaciones/ficha_enlaces/ficha_enlaces.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { FichaEnlace } from './entities/ficha-enlace.entity';
import { FichaEnlacesService } from './ficha-enlaces.service';
import { FichaEnlacesController } from './ficha-enlaces.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FichaEnlace, Sucursal])],
  controllers: [FichaEnlacesController],
  providers: [FichaEnlacesService],
  exports: [TypeOrmModule, FichaEnlacesService],
})
export class FichaEnlacesModule {}
