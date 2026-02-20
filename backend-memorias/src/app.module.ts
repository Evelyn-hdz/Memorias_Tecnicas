import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TelecomunicacionesModule } from './telecomunicaciones/telecomunicaciones.module';
import { ServidoresModule } from './servidores/servidores.module';
import { FireyCodModule } from './firey-cod/firey-cod.module';
import { ResponsivasModule } from './responsivas/responsivas.module';
import { MatrizCorreosModule } from './matriz-correos/matriz-correos.module';
import { EnlacesIntModule } from './enlaces-int/enlaces-int.module';
import { SwitchModule } from './switch/switch.module';
import { CableadoEstrucModule } from './cableado-estruc/cableado-estruc.module';
import { EquipoSiteModule } from './equipo-site/equipo-site.module';
import { SiteModule } from './site/site.module';
import { DiagramasModule } from './diagramas/diagramas.module';
import { DocGeneralModule } from './doc_general/doc_general.module';
import { CableadoRedModule } from './cableado_red/cableado_red.module';
import { EmpresasModule } from './empresas/empresas.module';
import { SucursalesModule } from './sucursales/sucursales.module';
import { FirewallModule } from './firewall/firewall.module';
import { ConmutadorModule } from './conmutador/conmutador.module';
import { ServidoradModule } from './servidorad/servidorad.module';
import { LicenciaservModule } from './licenciaserv/licenciaserv.module';
import { LicenciaequiModule } from './licenciaequi/licenciaequi.module';
import { RespaldosModule } from './respaldos/respaldos.module';
import { EquiposComputoModule } from './equipos_computo/equipos_computo.module';
import { ActiveDirectoryModule } from './active_directory/active_directory.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mssql',
      host: '192.168.50.9\\SQLEXPRESS',
      port: 1433,
      username: 'adminRoot',
      password: 'root',
      database: 'MemoriasTecnicas',
      synchronize: false,
      autoLoadEntities: true,
      extra: {
        trustServerCertificate: true,
      },
    }),

    // módulos
    TelecomunicacionesModule,
    ServidoresModule,
    FireyCodModule,
    ResponsivasModule,
    DocGeneralModule,
    DiagramasModule,
    SiteModule,
    EquipoSiteModule,
    CableadoEstrucModule,
    SwitchModule,
    EnlacesIntModule,
    MatrizCorreosModule,
    CableadoRedModule,
    EmpresasModule,
    SucursalesModule,
    FirewallModule,
    ConmutadorModule,
    ServidoradModule,
    LicenciaservModule,
    LicenciaequiModule,
    RespaldosModule,
    EquiposComputoModule,
    ActiveDirectoryModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
