// src/telecomunicaciones/ficha_tec_disp/ficha_tec_disp.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FichaTecDisp } from './entities/ficha_tec_disp.entity';
import { FichaTecDispService } from './ficha_tec_disp.service';
import { FichaTecDispController } from './ficha_tec_disp.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FichaTecDisp, Sucursal])],
  controllers: [FichaTecDispController],
  providers: [FichaTecDispService],
  exports: [TypeOrmModule, FichaTecDispService],
})
export class FichaTecDispModule {}
