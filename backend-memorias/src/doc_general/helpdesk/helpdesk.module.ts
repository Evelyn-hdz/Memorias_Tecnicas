// src/telecomunicaciones/helpdesk/helpdesk.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Helpdesk } from './entities/helpdesk.entity';
import { HelpdeskService } from './helpdesk.service';
import { HelpdeskController } from './helpdesk.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Helpdesk, Sucursal])],
  controllers: [HelpdeskController],
  providers: [HelpdeskService],
  exports: [TypeOrmModule, HelpdeskService],
})
export class HelpdeskModule {}
