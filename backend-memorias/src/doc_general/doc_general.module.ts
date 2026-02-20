import { Module } from '@nestjs/common';
import { MantenimientoModule } from './mantenimiento/mantenimiento.module';
import { HelpdeskModule } from './helpdesk/helpdesk.module';
import { PlanDeSustModule } from './plan-de-sust/plan-de-sust.module';
import { MatrizModule } from './matriz/matriz.module';

@Module({
  imports: [
    MantenimientoModule,
    HelpdeskModule,
    PlanDeSustModule,
    MatrizModule,
  ],
})
export class DocGeneralModule {}
