import { Module } from '@nestjs/common';
import { FacturasLicenciaModule } from './factura/factura.module';
import { MatrizLicenciaModule } from './matriz_licencia/matriz_licencia.module';

@Module({
  imports: [FacturasLicenciaModule, MatrizLicenciaModule],
})
export class LicenciaservModule {}
