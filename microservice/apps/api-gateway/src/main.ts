import { NestFactory } from '@nestjs/core';
import { ApiGatewayModule } from './api-gateway.module';

async function bootstrap() {
  const app = await NestFactory.create(ApiGatewayModule);
  app.enableCors({
    origin: [
      'http://localhost:3001', 
    ],
    credentials: true,
  });
  await app.listen(3000);
}
bootstrap();
