import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ResponsivaEquipComp } from './entities/responsiva_equip_comp.entity';
import { ResponsivaEquipCompService } from './responsiva_equip_comp.service';
import { ResponsivaEquipCompController } from './responsiva_equip_comp.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ResponsivaEquipComp, Sucursal])],
  controllers: [ResponsivaEquipCompController],
  providers: [ResponsivaEquipCompService],
  exports: [TypeOrmModule, ResponsivaEquipCompService],
})
export class ResponsivaEquipCompModule {}
