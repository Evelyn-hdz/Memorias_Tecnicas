import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Etiquetado } from './entities/etiquetado.entity';
import { EtiquetadoService } from './etiquetado.service';
import { EtiquetadoController } from './etiquetado.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Etiquetado, Sucursal])],
  controllers: [EtiquetadoController],
  providers: [EtiquetadoService],
  exports: [TypeOrmModule, EtiquetadoService],
})
export class EtiquetadoModule {}
