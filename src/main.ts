import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    const config = app.get(ConfigService);
    const logger = new Logger();

    app.enableCors({
        origin: config.getOrThrow<string>('HTTP_CORS').split(','),
        credentials: true,
    });

    const port = config.getOrThrow<number>('PORT');

    const host = config.getOrThrow('HOST') ?? 'localhost';

    await app.listen(port);

    logger.log(`Gateway on http://${host}:${port}`);
    logger.log(`Swagger on http://${host}:${port}/docs`);
}
bootstrap();
