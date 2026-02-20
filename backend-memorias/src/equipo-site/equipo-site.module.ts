import { Module } from '@nestjs/common';
import { FacturasCableadoEstrucModule } from './facturas/facturas.module';
import { AterrizarRackModule } from './aterrizaje-rack/aterrizaje-rack.module';
import { EvidenciaABCModule } from './evidenciaabc/evidenciaabc.module';
import { FTDispModule } from './ficha-tec-disp/ficha-tec-disp.module';

@Module({
  imports: [
    FacturasCableadoEstrucModule,
    AterrizarRackModule,
    EvidenciaABCModule,
    FTDispModule,
  ],
})
export class EquipoSiteModule {}
