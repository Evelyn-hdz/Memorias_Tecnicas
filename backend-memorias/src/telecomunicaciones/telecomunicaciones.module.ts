// src/telecomunicaciones/telecomunicaciones.module.ts
import { Module } from '@nestjs/common';
import { AccessPointModule } from './access_point/access_point.module';
import { EnlacesDeInternetModule } from './enlaces_de_internet/enlaces_de_internet.module';
import { SwitchModule } from './switch/switch.module';
import { EstadoModule } from './estado/estado.module';

@Module({
  imports: [
    AccessPointModule,
    EnlacesDeInternetModule,
    SwitchModule,
    EstadoModule,
  ],
})
export class TelecomunicacionesModule {}
