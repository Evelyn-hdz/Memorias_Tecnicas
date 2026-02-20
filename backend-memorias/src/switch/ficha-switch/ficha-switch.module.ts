// src/telecomunicaciones/ficha_switch/ficha_switch.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FichaSwitch } from './entities/ficha-switch.entity';
import { FichaSwitchService } from './ficha-switch.service';
import { FichaSwitchController } from './ficha-switch.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FichaSwitch, Sucursal])],
  controllers: [FichaSwitchController],
  providers: [FichaSwitchService],
  exports: [TypeOrmModule, FichaSwitchService],
})
export class FichaSwitchModule {}
