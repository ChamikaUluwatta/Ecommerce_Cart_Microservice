import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { ProductImage } from './entities/product_image.entity';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
    @InjectRepository(ProductImage)
    private productImageRepository: Repository<ProductImage>,
  ) {}

  async findAll(page: number = 1, limit: number = 10, category?: string): Promise<{ products: Product[]; total: number }> {
    const queryBuilder = this.productRepository.createQueryBuilder('product')
      .leftJoinAndSelect('product.images', 'images')
      .skip((page - 1) * limit)
      .take(limit);

    if (category) {
      queryBuilder.where('product.category = :category', { category });
    }

    const [products, total] = await queryBuilder.getManyAndCount();
    return { products, total };
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.productRepository.findOne({
      where: { id },
      relations: ['images'],
    });

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return product;
  }

  async create(productData: Partial<Product>, imageUrls: string[] = []): Promise<Product> {
    const product = this.productRepository.create(productData);
    const savedProduct = await this.productRepository.save(product);
    
    if (imageUrls.length > 0) {
      const images = imageUrls.map(url => 
        this.productImageRepository.create({ url, product: savedProduct })
      );
      await this.productImageRepository.save(images);
      savedProduct.images = images;
    }
    
    return savedProduct;
  }

  async update(id: number, productData: Partial<Product>, imageUrls?: string[]): Promise<Product> {
    const product = await this.findOne(id);
    
    Object.assign(product, productData);
    await this.productRepository.save(product);
    
    if (imageUrls) {
      await this.productImageRepository.delete({ product: { id } });
      if (imageUrls.length > 0) {
        const images = imageUrls.map(url => 
          this.productImageRepository.create({ url, product })
        );
        await this.productImageRepository.save(images);
        product.images = images;
      } else {
        product.images = [];
      }
    }
    
    return product;
  }

  async remove(id: number): Promise<void> {
    const product = await this.findOne(id);
    await this.productRepository.remove(product);
  }

  async updateStock(productId: number, quantityChange: number): Promise<number> {
    const product = await this.findOne(productId);
    product.stockQuantity += quantityChange;
    
    if (product.stockQuantity < 0) {
      throw new Error('Stock cannot be negative');
    }
    
    await this.productRepository.save(product);
    return product.stockQuantity;
  }
}
