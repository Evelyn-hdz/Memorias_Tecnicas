import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HojaTecnica } from './entities/hojas_tecnica.entity';
import { HojasTecnicasService } from './hojas_tecnicas.service';
import { HojasTecnicasController } from './hojas_tecnicas.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([HojaTecnica, Sucursal])],
  controllers: [HojasTecnicasController],
  providers: [HojasTecnicasService],
  exports: [TypeOrmModule, HojasTecnicasService],
})
export class HojasTecnicasModule {}
