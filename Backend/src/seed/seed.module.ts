import { Module } from '@nestjs/common';
import { SeedService } from './seed.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from 'src/product/entities/product.entity';
import { ProductImage } from 'src/product/entities/product_Image.entity';
import { CartItem } from 'src/cart/entities/cartItems.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Product, ProductImage, CartItem])],
  providers: [SeedService],
  exports: [SeedService]
})
export class SeedModule {}
