import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Nodos } from './entities/nodo.entity';
import { NodosService } from './nodos.service';
import { NodosController } from './nodos.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Nodos, Sucursal])],
  controllers: [NodosController],
  providers: [NodosService],
  exports: [TypeOrmModule, NodosService],
})
export class NodosModule {}
