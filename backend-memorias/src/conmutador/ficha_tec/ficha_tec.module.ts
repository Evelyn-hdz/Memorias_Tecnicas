import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FichaTecConmutador } from './entities/ficha_tec.entity';
import { FichaTecConmutadorService } from './ficha_tec.service';
import { FichaTecConmutadorController } from './ficha_tec.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FichaTecConmutador, Sucursal])],
  controllers: [FichaTecConmutadorController],
  providers: [FichaTecConmutadorService],
  exports: [TypeOrmModule, FichaTecConmutadorService],
})
export class FichaTecConmutadorModule {}
