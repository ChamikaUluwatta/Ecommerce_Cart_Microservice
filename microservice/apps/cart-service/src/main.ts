import { NestFactory } from '@nestjs/core';
import { CartModule } from './cart-service.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    CartModule,
    {
      transport: Transport.GRPC,
      options: {
        package: 'cart',
        protoPath: join(__dirname, '../../../proto/cart.proto'),
        url: '0.0.0.0:50001',  // Bind to all interfaces
      },
    },
  );
  await app.listen();
  console.log('Cart service is listening on gRPC port 50001');
}
bootstrap();
