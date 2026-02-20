import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Correo } from './entities/correo.entity';
import { CorreosService } from './correo.service';
import { CorreosController } from './correo.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Correo, Sucursal])],
  controllers: [CorreosController],
  providers: [CorreosService],
  exports: [TypeOrmModule, CorreosService],
})
export class CorreosModule {}
