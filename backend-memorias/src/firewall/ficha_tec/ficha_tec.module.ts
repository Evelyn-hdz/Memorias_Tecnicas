import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { FichaTec } from './entities/ficha_tec.entity';
import { FichaTecService } from './ficha_tec.service';
import { FichaTecController } from './ficha_tec.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FichaTec, Sucursal])],
  controllers: [FichaTecController],
  providers: [FichaTecService],
  exports: [TypeOrmModule, FichaTecService],
})
export class FichaTecModule {}
