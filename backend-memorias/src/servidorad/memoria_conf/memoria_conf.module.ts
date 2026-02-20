import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MemoriaConf } from './entities/memoria_conf.entity';
import { MemoriaConfService } from './memoria_conf.service';
import { MemoriaConfController } from './memoria_conf.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MemoriaConf, Sucursal])],
  controllers: [MemoriaConfController],
  providers: [MemoriaConfService],
  exports: [TypeOrmModule, MemoriaConfService],
})
export class MemoriaConfModule {}
