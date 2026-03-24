import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { CartController } from './cart/cart.controller';
import { HealthController } from './health/health.controller';
import { ProductController } from './product/product.controller';
import { UserController } from './user/user.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'PRODUCT_SERVICE',
        transport: Transport.GRPC,
        options: {
          package: 'product',
          protoPath: join(__dirname, '../../../proto/product.proto'),
          url: 'product-service:50002',
          loader: {
            keepCase: true,
            longs: Number,
            enums: String,
            defaults: true,
            oneofs: true,
          },
        },
      },
      {
        name: 'CART_SERVICE',
        transport: Transport.GRPC,
        options: {
          package: 'cart',
          protoPath: join(__dirname, '../../../proto/cart.proto'),
          url: 'cart-service:50001',
          loader: {
            keepCase: true,
            longs: Number,
            enums: String,
            defaults: true,
            oneofs: true,
          },
        },
      },
      {
        name: 'USER_SERVICE',
        transport: Transport.GRPC,
        options: {
          package: 'user',
          protoPath: join(__dirname, '../../../proto/user.proto'),
          url: 'user-service:50003',
          loader: {
            keepCase: true,
            longs: Number,
            enums: String,
            defaults: true,
            oneofs: true,
          },
        },
      },
    ]),
  ],
  controllers: [
    CartController,
    HealthController,
    ProductController,
    UserController,
  ],
  providers: [],
})
export class ApiGatewayModule {}
