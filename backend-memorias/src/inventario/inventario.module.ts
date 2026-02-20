import { Module } from '@nestjs/common';
import { InventarioGeneralModule } from './inventario_general/inventario_general.module';
import { AccesosModule } from './accesos/accesos.module';
import { CuentasOfficeModule } from './cuentas_office/cuentas_office.module';
import { TelefonosExtModule } from './telefonos_ext/telefonos_ext.module';
import { CelularesModule } from './celulares/celulares.module';
import { TabletasModule } from './tabletas/tabletas.module';
import { PatchPanelModule } from './patch_panel/patch_panel.module';
import { FacturasModule } from './facturas/facturas.module';
import { ImpresorasModule } from './impresoras/impresoras.module';
import { CorreosModule } from './correo/correo.module';

@Module({
  imports: [
    InventarioGeneralModule,
    AccesosModule,
    CuentasOfficeModule,
    TelefonosExtModule,
    CelularesModule,
    TabletasModule,
    PatchPanelModule,
    FacturasModule,
    ImpresorasModule,
    CorreosModule,
  ],
})
export class InventarioModule {}
