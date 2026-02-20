import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MatrizLicenciamientoServer } from './entities/matriz_licencia.entity';
import { MatrizLicenciaService } from './matriz_licencia.service';
import { MatrizLicenciaController } from './matriz_licencia.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MatrizLicenciamientoServer, Sucursal])],
  controllers: [MatrizLicenciaController],
  providers: [MatrizLicenciaService],
  exports: [TypeOrmModule, MatrizLicenciaService],
})
export class MatrizLicenciaModule {}
