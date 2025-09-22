import { Injectable, NotFoundException } from '@nestjs/common';
import { Product } from './entities/product.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepo: Repository<Product>,
  ) {}

  async findAll(): Promise<Product[]> {
    return await this.productRepo.find({ relations: ['images'] });
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.productRepo.findOne({ 
      where: { id }, 
      relations: ['images'] 
    });
    
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    
    return product;
  }

  async create(productData: Partial<Product>): Promise<Product> {
    const product = this.productRepo.create(productData);
    return await this.productRepo.save(product);
  }

  async update(id: number, productData: Partial<Product>): Promise<Product> {
    await this.productRepo.update(id, productData);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.productRepo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
  }
}
