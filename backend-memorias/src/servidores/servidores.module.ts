import { Module } from '@nestjs/common';
import { ControlDeCambiosModule } from './control_de_cambios/control_de_cambios.module';
import { FichaTecnicaModule } from './ficha_tecnica/ficha_tecnica.module';
import { MemoriaInstalacionModule } from './memoria_instalacion/memoria_instalacion.module';
import { PlanMLModule } from './plan_ml/plan_ml.module';
import { EstadoModule } from './estado/estado.module';

@Module({
  imports: [
    ControlDeCambiosModule,
    FichaTecnicaModule,
    MemoriaInstalacionModule,
    PlanMLModule,
    EstadoModule,
  ],
})
export class ServidoresModule {}
