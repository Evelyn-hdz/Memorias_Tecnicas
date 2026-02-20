import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EvidenciaBdnas } from './entities/evidencia_bdna.entity';
import { EvidenciaBdnasService } from './evidencia_bdnas.service';
import { EvidenciaBdnasController } from './evidencia_bdnas.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EvidenciaBdnas, Sucursal])],
  controllers: [EvidenciaBdnasController],
  providers: [EvidenciaBdnasService],
  exports: [TypeOrmModule, EvidenciaBdnasService],
})
export class EvidenciaBdnasModule {}
