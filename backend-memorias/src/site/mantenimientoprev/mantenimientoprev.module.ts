// src/mantenimiento_prev/mantenimiento_prev.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MantenimientoPrev } from './entities/mantenimientoprev.entity';
import { MantenimientoPrevService } from './mantenimientoprev.service';
import { MantenimientoPrevController } from './mantenimientoprev.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MantenimientoPrev, Sucursal])],
  controllers: [MantenimientoPrevController],
  providers: [MantenimientoPrevService],
  exports: [TypeOrmModule, MantenimientoPrevService],
})
export class MantenimientoPrevModule {}
