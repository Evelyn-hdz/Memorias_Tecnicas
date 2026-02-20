// src/documentacion/evidenciaabc/evidenciaabc.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EvidenciaABC } from './entities/evidenciaabc.entity';
import { EvidenciaABCService } from './evidenciaabc.service';
import { EvidenciaABCController } from './evidenciaabc.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EvidenciaABC, Sucursal])],
  controllers: [EvidenciaABCController],
  providers: [EvidenciaABCService],
  exports: [TypeOrmModule, EvidenciaABCService],
})
export class EvidenciaABCModule {}
