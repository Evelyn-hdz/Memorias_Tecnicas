import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TelefonosExt } from './entities/telefonos_ext.entity';
import { TelefonosExtService } from './telefonos_ext.service';
import { TelefonosExtController } from './telefonos_ext.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TelefonosExt, Sucursal])],
  controllers: [TelefonosExtController],
  providers: [TelefonosExtService],
  exports: [TypeOrmModule, TelefonosExtService],
})
export class TelefonosExtModule {}
