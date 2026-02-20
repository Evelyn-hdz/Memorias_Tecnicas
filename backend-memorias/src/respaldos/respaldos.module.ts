import { Module } from '@nestjs/common';
import { EvidenciaBDDiariaModule } from './evidencia_bddiaria/evidencia_bddiaria.module';
import { EvidenciaBdExternaModule } from './evidencia_bdexterna/evidencia_bdexterna.module';
import { EvidenciaBdnasModule } from './evidencia_bdnas/evidencia_bdnas.module';
import { EvidenciaUsuanasModule } from './evidencia_usuanas/evidencia_usuanas.module';
import { PoliticasyprocBdModule } from './politicasyproc_bd/politicasyproc_bd.module';
import { PoliticasyprocUsuarioModule } from './politicasyproc_usuario/politicasyproc_usuario.module';

@Module({
  imports: [
    EvidenciaBDDiariaModule,
    EvidenciaBdExternaModule,
    EvidenciaBdnasModule,
    EvidenciaUsuanasModule,
    PoliticasyprocBdModule,
    PoliticasyprocUsuarioModule,
  ],
})
export class RespaldosModule {}
