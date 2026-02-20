import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EvilisComp } from './entities/evilis_comp.entity';
import { EvilisCompService } from './evilis_comp.service';
import { EvilisCompController } from './evilis_comp.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EvilisComp, Sucursal])],
  controllers: [EvilisCompController],
  providers: [EvilisCompService],
  exports: [TypeOrmModule, EvilisCompService],
})
export class EvilisCompModule {}
