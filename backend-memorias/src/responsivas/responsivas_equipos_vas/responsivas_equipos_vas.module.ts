import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ResponsivasEquiposVas } from './entities/responsivas_equipos_va.entity';
import { ResponsivasEquiposVasService } from './responsivas_equipos_vas.service';
import { ResponsivasEquiposVasController } from './responsivas_equipos_vas.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ResponsivasEquiposVas, Sucursal])],
  controllers: [ResponsivasEquiposVasController],
  providers: [ResponsivasEquiposVasService],
  exports: [TypeOrmModule, ResponsivasEquiposVasService],
})
export class ResponsivasEquiposVasModule {}
