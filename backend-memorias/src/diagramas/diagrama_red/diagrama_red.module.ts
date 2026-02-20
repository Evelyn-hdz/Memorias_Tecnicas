import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DiagramaRed } from './entities/diagrama_red.entity';
import { DiagramaRedService } from './diagrama_red.service';
import { DiagramaRedController } from './diagrama_red.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DiagramaRed, Sucursal])],
  controllers: [DiagramaRedController],
  providers: [DiagramaRedService],
  exports: [TypeOrmModule, DiagramaRedService],
})
export class DiagramaRedModule {}
