import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Accesos } from './entities/acceso.entity';
import { AccesosService } from './accesos.service';
import { AccesosController } from './accesos.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Accesos, Sucursal])],
  controllers: [AccesosController],
  providers: [AccesosService],
  exports: [TypeOrmModule, AccesosService],
})
export class AccesosModule {}
