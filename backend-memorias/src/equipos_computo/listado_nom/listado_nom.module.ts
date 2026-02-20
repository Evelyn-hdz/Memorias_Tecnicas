import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListadoNom } from './entities/listado_nom.entity';
import { ListadoNomService } from './listado_nom.service';
import { ListadoNomController } from './listado_nom.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ListadoNom, Sucursal])],
  controllers: [ListadoNomController],
  providers: [ListadoNomService],
  exports: [TypeOrmModule, ListadoNomService],
})
export class ListadoNomModule {}
