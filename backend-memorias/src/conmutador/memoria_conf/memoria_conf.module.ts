import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MemoriaConfConmutador } from './entities/memoria_conf.entity';
import { MemoriaConfService } from './memoria_conf.service';
import { MemoriaConfController } from './memoria_conf.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MemoriaConfConmutador, Sucursal])],
  controllers: [MemoriaConfController],
  providers: [MemoriaConfService],
  exports: [TypeOrmModule, MemoriaConfService],
})
export class MemoriaConfModule {}
