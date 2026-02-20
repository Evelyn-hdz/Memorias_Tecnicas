import { Module } from '@nestjs/common';
import { FacturasModule } from './facturas/facturas.module';
import { FichaCableadoModule } from './ficha-cableado/ficha-cableado.module';

@Module({
  imports: [FacturasModule, FichaCableadoModule],
})
export class CableadoEstrucModule {}
