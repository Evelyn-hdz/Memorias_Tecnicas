// src/telecomunicaciones/unodos/unodos.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Unodos } from './entities/unodo.entity';
import { UnodosService } from './unodos.service';
import { UnodosController } from './unodos.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Unodos, Sucursal])],
  controllers: [UnodosController],
  providers: [UnodosService],
  exports: [TypeOrmModule, UnodosService],
})
export class UnodosModule {}
