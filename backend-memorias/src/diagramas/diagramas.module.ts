import { Module } from '@nestjs/common';
import { DiagramaRedModule } from './diagrama_red/diagrama_red.module';
import { UnodosModule } from './unodos/unodos.module';
import { DiagramaRackModule } from './diagrama-rack/diagrama-rack.module';
import { DiagramaInterconexionModule } from './diagrama-interconexion/diagrama-interconexion.module';
import { MatrizSegmentacionModule } from './matriz-segmentacion/matriz-segmentacion.module';
import { EstadoModule } from './estado/estado.module';

@Module({
  imports: [
    DiagramaRedModule,
    UnodosModule,
    DiagramaRackModule,
    DiagramaInterconexionModule,
    MatrizSegmentacionModule,
    EstadoModule,
  ],
})
export class DiagramasModule {}
