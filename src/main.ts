import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  // "transform: true permite convertir los query params de string a number"
  await app.listen(3005);
  console.log('Search service running on port 3005');
}

bootstrap();