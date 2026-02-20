import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EnlacesDeInternet } from './entities/enlaces_de_internet.entity';
import { EnlacesDeInternetService } from './enlaces_de_internet.service';
import { EnlacesDeInternetController } from './enlaces_de_internet.controller';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EnlacesDeInternet, Sucursal])],
  controllers: [EnlacesDeInternetController],
  providers: [EnlacesDeInternetService],
  exports: [TypeOrmModule, EnlacesDeInternetService],
})
export class EnlacesDeInternetModule {}
