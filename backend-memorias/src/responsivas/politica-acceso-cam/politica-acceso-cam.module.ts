import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PoliticaAccesoCam } from './entities/politica-acceso-cam.entity';
import { PoliticaAccesoCamService } from './politica-acceso-cam.service';
import { PoliticaAccesoCamController } from './politica-acceso-cam.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PoliticaAccesoCam, Sucursal])],
  controllers: [PoliticaAccesoCamController],
  providers: [PoliticaAccesoCamService],
  exports: [TypeOrmModule, PoliticaAccesoCamService],
})
export class PoliticaAccesoCamModule {}
