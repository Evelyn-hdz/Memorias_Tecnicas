import { Module } from '@nestjs/common';
import { FacturasEnlacesModule } from './facturas/facturas.module';
import { FichaEnlacesModule } from './ficha-enlaces/ficha-enlaces.module';

@Module({
  imports: [FacturasEnlacesModule, FichaEnlacesModule],
})
export class EnlacesIntModule {}
