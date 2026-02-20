import { Module } from '@nestjs/common';
import { EstructuraAdModule } from './estructura/estructura.module';
import { MatrizAdModule } from './matriz_ad/matriz_ad.module';
import { PoliticasSrModule } from './politicas_sr/politicas_sr.module';

@Module({
  imports: [EstructuraAdModule, MatrizAdModule, PoliticasSrModule],
})
export class ActiveDirectoryModule {}
