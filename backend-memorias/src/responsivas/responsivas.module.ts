import { Module } from '@nestjs/common';
import { PoliticaUsoModule } from './politicas-de-uso/politicas-de-uso.module';
import { ResponsivasClavesyContrasenasModule } from './responsivas-claves-ycontrasenas/responsivas-claves-ycontrasenas.module';
import { PoliticaCancelacionModule } from './politica-de-cancelacion/politica-de-cancelacion.module';
import { PoliticaAccesoCamModule } from './politica-acceso-cam/politica-acceso-cam.module';
import { ResponsivaEquipCompModule } from './responsiva_equip_comp/responsiva_equip_comp.module';
import { MatrizUsuariosModule } from './matriz_de_usuarios/matriz_de_usuarios.module';
import { ResponsivasEquiposSiteModule } from './responsivas_equipos_site/responsivas_equipos_site.module';
import { ResponsivasEquiposVasModule } from './responsivas_equipos_vas/responsivas_equipos_vas.module';
import { ResponsivasServidoresModule } from './responsivas_servidores/responsivas_servidores.module';

@Module({
  imports: [
    PoliticaUsoModule,
    ResponsivasClavesyContrasenasModule,
    PoliticaCancelacionModule,
    PoliticaAccesoCamModule,
    ResponsivaEquipCompModule,
    MatrizUsuariosModule,
    ResponsivasEquiposSiteModule,
    ResponsivasEquiposVasModule,
    ResponsivasServidoresModule,
  ],
})
export class ResponsivasModule {}
