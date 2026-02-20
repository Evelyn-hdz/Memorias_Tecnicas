import { Module } from '@nestjs/common';
import { FacturasConmutadorModule } from './factura/factura.module';
import { FichaTecConmutadorModule } from './ficha_tec/ficha_tec.module';
import { CodigoSegModule } from './codigos_seg/codigos_seg.module';
import { DiagTrocModule } from './diag_troc/diag_troc.module';
import { EtiquetadoModule } from './etiquetado/etiquetado.module';
import { MemoriaConfModule } from './memoria_conf/memoria_conf.module';
import { PlanMarcadoModule } from './plan_marcado/plan_marcado.module';

@Module({
  imports: [
    FacturasConmutadorModule,
    FichaTecConmutadorModule,
    CodigoSegModule,
    DiagTrocModule,
    EtiquetadoModule,
    MemoriaConfModule,
    PlanMarcadoModule,
  ],
})
export class ConmutadorModule {}
