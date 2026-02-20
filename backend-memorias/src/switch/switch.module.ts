import { Module } from '@nestjs/common';
import { FacturasSwitchModule } from './facturas/facturas.module';
import { FichaSwitchModule } from './ficha-switch/ficha-switch.module';

@Module({
  imports: [FacturasSwitchModule, FichaSwitchModule],
})
export class SwitchModule {}
