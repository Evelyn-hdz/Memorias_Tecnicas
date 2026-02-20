import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SwitchEntity } from './entities/switch.entity';
import { SwitchService } from './switch.service';
import { SwitchController } from './switch.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SwitchEntity, Sucursal])],
  controllers: [SwitchController],
  providers: [SwitchService],
  exports: [TypeOrmModule, SwitchService],
})
export class SwitchModule {}
