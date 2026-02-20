import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MemoriaTecnica } from './entities/memoria_tecnica.entity';
import { MemoriaTecnicaService } from './memoria_tecnica.service';
import { MemoriaTecnicaController } from './memoria_tecnica.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MemoriaTecnica, Sucursal])],
  controllers: [MemoriaTecnicaController],
  providers: [MemoriaTecnicaService],
  exports: [TypeOrmModule, MemoriaTecnicaService],
})
export class MemoriaTecnicaModule {}
