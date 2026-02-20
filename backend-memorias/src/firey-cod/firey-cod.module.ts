import { Module } from '@nestjs/common';
import { CodigosDeSeguridadModule } from './codigos-de-seguridad/codigos-de-seguridad.module';
import { DiagramasTroncalesModule } from './diagramas-de-troncales/diagramas-de-troncales.module';
import { EtiquetadoRyPModule } from './etiquetado-ry-p/etiquetado-ry-p.module';
import { MemoriaConfyEquiModule } from './memoria-confy-equi/memoria-confy-equi.module';
import { PlanMarcadoModule } from './plan_marcado/plan_marcado.module';
import { EstadoModule } from './estado/estado.module';

@Module({
  imports: [
    CodigosDeSeguridadModule,
    DiagramasTroncalesModule,
    EtiquetadoRyPModule,
    MemoriaConfyEquiModule,
    PlanMarcadoModule,
    EstadoModule,
  ],
})
export class FireyCodModule {}
