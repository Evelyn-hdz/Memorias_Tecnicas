// src/telecomunicaciones/access_point/access_point.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessPoint } from './entities/access_point.entity';
import { AccessPointService } from './access_point.service';
import { AccessPointController } from './access_point.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AccessPoint, Sucursal])],
  controllers: [AccessPointController],
  providers: [AccessPointService],
  exports: [TypeOrmModule, AccessPointService],
})
export class AccessPointModule {}
