
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { join } from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // IMÁGENES DE LOS PRODUCTOS
  app.useStaticAssets(join(process.cwd(), 'uploads'), {
    prefix: '/uploads/',
  });
  
app.enableCors({
  origin: process.env.FRONTEND_URL
    ? ['http://localhost:5173', process.env.FRONTEND_URL]
    : ['http://localhost:5173'],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
});
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // PARA MI SWAGGER
  const config = new DocumentBuilder()
    .setTitle('LUMÉ COSMETICS API')
    .setDescription('Documentación de la API del sistema LUMÉ COSMETICS')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const documento = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documento);

  await app.listen(process.env.PORT ?? 3000, '0.0.0.0');
}

void bootstrap();
