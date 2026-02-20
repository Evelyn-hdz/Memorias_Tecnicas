import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Tableta } from './entities/tableta.entity';
import { TabletasService } from './tabletas.service';
import { TabletasController } from './tabletas.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Tableta, Sucursal])],
  controllers: [TabletasController],
  providers: [TabletasService],
  exports: [TypeOrmModule, TabletasService],
})
export class TabletasModule {}
