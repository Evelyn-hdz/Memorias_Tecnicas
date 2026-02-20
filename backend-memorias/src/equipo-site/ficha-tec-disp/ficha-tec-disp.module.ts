// src/telecomunicaciones/ftdisp/ftdisp.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FTDisp } from './entities/ficha-tec-disp.entity';
import { FTDispService } from './ficha-tec-disp.service';
import { FTDispController } from './ficha-tec-disp.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FTDisp, Sucursal])],
  controllers: [FTDispController],
  providers: [FTDispService],
  exports: [TypeOrmModule, FTDispService],
})
export class FTDispModule {}
