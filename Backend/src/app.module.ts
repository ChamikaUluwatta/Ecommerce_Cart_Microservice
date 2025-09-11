import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CartModule } from './cart/cart.module';
import { ProductModule } from './product/product.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './product/entities/product.entity';
import { ProductImage } from './product/entities/product_Image.entity';
import { CartItem } from './cart/entities/cartItems.entity';
import { Cart } from './cart/entities/cart.entity';
import { UserModule } from './user/user.module';
import { User } from './user/entities/user.entity';
import { Address } from './user/entities/address.entity';
import { SeedModule } from './seed/seed.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'microserviceCart',
      synchronize: true,
      entities: [Cart, CartItem, Product, ProductImage, User, Address],
      autoLoadEntities: true
    }),
    CartModule,
    ProductModule,
    UserModule,
    SeedModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
