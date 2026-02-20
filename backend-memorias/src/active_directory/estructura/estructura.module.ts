import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { EstructuraAD } from './entities/estructura.entity';
import { EstructuraAdService } from './estructura.service';
import { EstructuraAdController } from './estructura.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EstructuraAD, Sucursal])],
  controllers: [EstructuraAdController],
  providers: [EstructuraAdService],
  exports: [TypeOrmModule, EstructuraAdService],
})
export class EstructuraAdModule {}
