// src/firewall/matriz_politica/matriz_politica.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { MatrizPolitica } from './entities/matriz_politica.entity';
import { MatrizPoliticaService } from './matriz_politica.service';
import { MatrizPoliticaController } from './matriz_politica.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MatrizPolitica, Sucursal])],
  controllers: [MatrizPoliticaController],
  providers: [MatrizPoliticaService],
  exports: [TypeOrmModule, MatrizPoliticaService],
})
export class MatrizPoliticaModule {}
