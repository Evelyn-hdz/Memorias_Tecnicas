// src/matriz_de_usuarios/matriz_de_usuarios.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MatrizUsuarios } from './entities/matriz_de_usuario.entity';
import { MatrizUsuariosService } from './matriz_de_usuarios.service';
import { MatrizUsuariosController } from './matriz_de_usuarios.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MatrizUsuarios, Sucursal])],
  controllers: [MatrizUsuariosController],
  providers: [MatrizUsuariosService],
})
export class MatrizUsuariosModule {}
