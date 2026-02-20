// src/documentos/politicasyproc_usuario/politicasyproc_usuario.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PoliticasyprocUsuario } from './entities/politicasyproc_usuario.entity';
import { PoliticasyprocUsuarioService } from './politicasyproc_usuario.service';
import { PoliticasyprocUsuarioController } from './politicasyproc_usuario.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PoliticasyprocUsuario, Sucursal])],
  controllers: [PoliticasyprocUsuarioController],
  providers: [PoliticasyprocUsuarioService],
  exports: [TypeOrmModule, PoliticasyprocUsuarioService],
})
export class PoliticasyprocUsuarioModule {}
