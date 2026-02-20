import { Module } from '@nestjs/common';
import { MantenimientoPrevModule } from './mantenimientoprev/mantenimientoprev.module';
import { FacturasSiteModule } from 'src/site/facturas/facturas.module';

@Module({
  imports: [FacturasSiteModule, MantenimientoPrevModule],
})
export class SiteModule {}
