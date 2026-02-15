import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Разрешаем CORS для фронта
  app.enableCors({
    origin: 'http://localhost:5173', // адрес фронта
    credentials: true, // если нужны куки
  });

  await app.listen(3000);
}
void bootstrap();
