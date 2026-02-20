// src/control_de_cambios/control_de_cambios.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ControlDeCambioEntity } from './entities/control_de_cambio.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';
import { ControlDeCambiosService } from './control_de_cambios.service';
import { ControlDeCambiosController } from './control_de_cambios.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ControlDeCambioEntity, Sucursal])],
  controllers: [ControlDeCambiosController],
  providers: [ControlDeCambiosService],
  exports: [TypeOrmModule, ControlDeCambiosService],
})
export class ControlDeCambiosModule {}
