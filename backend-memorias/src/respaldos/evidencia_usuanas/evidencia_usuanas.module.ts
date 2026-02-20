import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EvidenciaUsuanas } from './entities/evidencia_usuana.entity';
import { EvidenciaUsuanasService } from './evidencia_usuanas.service';
import { EvidenciaUsuanasController } from './evidencia_usuanas.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EvidenciaUsuanas, Sucursal])],
  controllers: [EvidenciaUsuanasController],
  providers: [EvidenciaUsuanasService],
  exports: [TypeOrmModule, EvidenciaUsuanasService],
})
export class EvidenciaUsuanasModule {}
