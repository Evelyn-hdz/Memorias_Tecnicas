import { Module } from '@nestjs/common';
import { FacturasServidorADModule } from './factura/factura.module';
import { FichaTecModule } from './ficha_tec/ficha_tec.module';
import { GarantiaServidorAdModule } from './garantia/garantia.module';
import { MemoriaConfModule } from './memoria_conf/memoria_conf.module';

@Module({
  imports: [
    FacturasServidorADModule,
    FichaTecModule,
    GarantiaServidorAdModule,
    MemoriaConfModule,
  ],
})
export class ServidoradModule {}
