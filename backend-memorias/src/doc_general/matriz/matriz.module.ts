import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Matriz } from './entities/matriz.entity';
import { MatrizService } from './matriz.service';
import { MatrizController } from './matriz.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Matriz, Sucursal])],
  controllers: [MatrizController],
  providers: [MatrizService],
  exports: [TypeOrmModule, MatrizService],
})
export class MatrizModule {}
