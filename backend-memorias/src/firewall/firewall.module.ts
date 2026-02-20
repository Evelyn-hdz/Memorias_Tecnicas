import { Module } from '@nestjs/common';
import { FichaTecModule } from './ficha_tec/ficha_tec.module';
import { MatrizPoliticaModule } from './matriz_politica/matriz_politica.module';
import { MemoriaConfModule } from './memoria_conf/memoria_conf.module';

@Module({
  imports: [FichaTecModule, MatrizPoliticaModule, MemoriaConfModule],
})
export class FirewallModule {}
