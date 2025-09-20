import { NestFactory } from '@nestjs/core';
import { ProductModule } from './product-service.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    ProductModule,
    {
      transport: Transport.GRPC,
      options: {
        package: 'product',
        protoPath: join(__dirname, '../../../proto/product.proto'),
        url: '0.0.0.0:50002',  // Bind to all interfaces
      },
    },
  );
  await app.listen();
  console.log('Product service is listening on gRPC port 50002');
}
bootstrap();
