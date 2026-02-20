// src/telecomunicaciones/aterrizar_rack/aterrizar_rack.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AterrizarRack } from './entities/aterrizaje-rack.entity';
import { AterrizarRackService } from './aterrizaje-rack.service';
import { AterrizarRackController } from './aterrizaje-rack.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AterrizarRack, Sucursal])],
  controllers: [AterrizarRackController],
  providers: [AterrizarRackService],
  exports: [TypeOrmModule, AterrizarRackService],
})
export class AterrizarRackModule {}
