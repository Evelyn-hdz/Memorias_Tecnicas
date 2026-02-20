import { Module } from '@nestjs/common';
import { HojasTecnicasModule } from './hojas_tecnicas/hojas_tecnicas.module';
import { MemoriaTecnicaModule } from './memoria_tecnica/memoria_tecnica.module';
import { PruebasPentascanerModule } from './pruebas_pentascaner/pruebas_pentascaner.module';
import { NodosModule } from './nodos/nodos.module';

@Module({
  imports: [
    HojasTecnicasModule,
    MemoriaTecnicaModule,
    PruebasPentascanerModule,
    NodosModule,
  ],
})
export class CableadoRedModule {}
