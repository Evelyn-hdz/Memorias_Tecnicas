import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import * as path from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const logger = new Logger('Bootstrap');

  try {
    // 👇 TIPAR como Express
    const app = await NestFactory.create<NestExpressApplication>(AppModule);

    app.enableCors({
      origin: 'http://127.0.0.1:5500',
      credentials: true,
    });

    // 👇 YA NO DA ERROR
    app.useStaticAssets(path.join(__dirname, '..', 'public'));

    const port = process.env.PORT || 3000;
    await app.listen(port, '0.0.0.0');

    logger.log(`🚀 Servidor corriendo en: http://localhost:${port}`);
  } catch (error) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    logger.error(`❌ Error iniciando el servidor: ${error.message}`);
    process.exit(1);
  }
}

void bootstrap();
