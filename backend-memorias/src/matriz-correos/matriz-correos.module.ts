import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MatrizCorreos } from './entities/matriz-correo.entity';
import { MatrizCorreosService } from './matriz-correos.service';
import { MatrizCorreosController } from './matriz-correos.controller';
import { Sucursal } from '../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MatrizCorreos, Sucursal])],
  controllers: [MatrizCorreosController],
  providers: [MatrizCorreosService],
  exports: [TypeOrmModule, MatrizCorreosService],
})
export class MatrizCorreosModule {}
