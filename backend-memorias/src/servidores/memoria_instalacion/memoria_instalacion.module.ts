// src/telecomunicaciones/memoria_instalacion/memoria_instalacion.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MemoriaInstalacion } from './entities/memoria_instalacion.entity';
import { MemoriaInstalacionService } from './memoria_instalacion.service';
import { MemoriaInstalacionController } from './memoria_instalacion.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MemoriaInstalacion, Sucursal])],
  controllers: [MemoriaInstalacionController],
  providers: [MemoriaInstalacionService],
  exports: [TypeOrmModule, MemoriaInstalacionService],
})
export class MemoriaInstalacionModule {}
