import { Module } from '@nestjs/common';
import { MatrizLicenciaModule } from './matriz_licencia/matriz_licencia.module';
import { FacturasModule } from './factura/factura.module';

@Module({
  imports: [MatrizLicenciaModule, FacturasModule],
})
export class LicenciaequiModule {}
