import { Module } from '@nestjs/common';
import { FacturaEcModule } from './factura_ec/factura_ec.module';
import { FacturaRegModule } from './factura_reg/factura_reg.module';
import { EvilisCompModule } from './evilis_comp/evilis_comp.module';
import { FichaTecDispModule } from './ficha_tec_disp/ficha_tec_disp.module';
import { ListadoNomModule } from './listado_nom/listado_nom.module';

@Module({
  imports: [
    FacturaEcModule,
    FacturaRegModule,
    EvilisCompModule,
    FichaTecDispModule,
    ListadoNomModule,
  ],
})
export class EquiposComputoModule {}
