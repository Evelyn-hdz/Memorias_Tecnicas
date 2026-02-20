import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MemoriaConfyEqui } from './entities/memoria-confy-equi.entity';
import { MemoriaConfyEquiService } from './memoria-confy-equi.service';
import { MemoriaConfyEquiController } from './memoria-confy-equi.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MemoriaConfyEqui, Sucursal])],
  controllers: [MemoriaConfyEquiController],
  providers: [MemoriaConfyEquiService],
  exports: [TypeOrmModule, MemoriaConfyEquiService],
})
export class MemoriaConfyEquiModule {}
