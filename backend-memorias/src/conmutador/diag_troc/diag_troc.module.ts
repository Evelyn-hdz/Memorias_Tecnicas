// src/telecomunicaciones/diag_troc/diag_troc.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DiagramaTronConmutador } from './entities/diag_troc.entity';
import { DiagTrocService } from './diag_troc.service';
import { DiagTrocController } from './diag_troc.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DiagramaTronConmutador, Sucursal])],
  controllers: [DiagTrocController],
  providers: [DiagTrocService],
  exports: [TypeOrmModule, DiagTrocService],
})
export class DiagTrocModule {}
