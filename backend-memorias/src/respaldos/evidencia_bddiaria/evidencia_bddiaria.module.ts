import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { EvidenciaBDDiaria } from './entities/evidencia_bddiaria.entity';
import { EvidenciaBDDiariaService } from './evidencia_bddiaria.service';
import { EvidenciaBDDiariaController } from './evidencia_bddiaria.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EvidenciaBDDiaria, Sucursal])],
  controllers: [EvidenciaBDDiariaController],
  providers: [EvidenciaBDDiariaService],
  exports: [TypeOrmModule, EvidenciaBDDiariaService],
})
export class EvidenciaBDDiariaModule {}
