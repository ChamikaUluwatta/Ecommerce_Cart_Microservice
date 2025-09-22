import { Module } from "@nestjs/common";
import { ProductController } from "./product.controller";
import { ProductService } from "./product.service";
import { Product } from "./entities/product.entity";
import { TypeOrmModule } from "@nestjs/typeorm";
import { CartItem } from "src/cart/entities/cartItems.entity";
import { ProductImage } from "./entities/product_Image.entity";

@Module({
    imports: [TypeOrmModule.forFeature([Product, ProductImage, CartItem])],
    controllers: [ProductController],
    providers: [ProductService],
})
export class ProductModule {}