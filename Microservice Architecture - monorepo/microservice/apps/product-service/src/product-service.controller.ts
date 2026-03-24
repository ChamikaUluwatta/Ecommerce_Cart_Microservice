import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { ProductService } from './product-service.service';

@Controller()
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @GrpcMethod('ProductService', 'GetProduct')
  async getProduct(data: { id: number }) {
    const product = await this.productService.findOne(data.id);
    return { product: this.transformProductToGrpc(product) };
  }

  @GrpcMethod('ProductService', 'GetProducts')
  async getProducts(data: {
    page?: number;
    limit?: number;
    category?: string;
  }) {
    const { products, total } = await this.productService.findAll(
      data.page || 1,
      data.limit || 10,
      data.category,
    );

    return {
      products: products.map((product) => this.transformProductToGrpc(product)),
      total,
      page: data.page || 1,
      limit: data.limit || 10,
    };
  }

  @GrpcMethod('ProductService', 'CreateProduct')
  async createProduct(data: {
    name: string;
    description: string;
    price: number;
    stock_quantity: number;
    category: string;
    image_urls: string[];
  }) {
    const product = await this.productService.create(
      {
        name: data.name,
        description: data.description,
        price: data.price,
        stockQuantity: data.stock_quantity,
        category: data.category,
      },
      data.image_urls || [],
    );

    return { product: this.transformProductToGrpc(product) };
  }

  @GrpcMethod('ProductService', 'UpdateProduct')
  async updateProduct(data: {
    id: number;
    name?: string;
    description?: string;
    price?: number;
    stock_quantity?: number;
    category?: string;
    image_urls?: string[];
  }) {
    const updateData: any = {};
    if (data.name) updateData.name = data.name;
    if (data.description) updateData.description = data.description;
    if (data.price) updateData.price = data.price;
    if (data.stock_quantity !== undefined)
      updateData.stockQuantity = data.stock_quantity;
    if (data.category) updateData.category = data.category;

    const product = await this.productService.update(
      data.id,
      updateData,
      data.image_urls,
    );
    return { product: this.transformProductToGrpc(product) };
  }

  @GrpcMethod('ProductService', 'DeleteProduct')
  async deleteProduct(data: { id: number }) {
    await this.productService.remove(data.id);
    return { success: true };
  }

  @GrpcMethod('ProductService', 'GetProductStock')
  async getProductStock(data: { product_id: number }) {
    const product = await this.productService.findOne(data.product_id);
    return { stock_quantity: product.stockQuantity };
  }

  @GrpcMethod('ProductService', 'UpdateProductStock')
  async updateProductStock(data: {
    product_id: number;
    quantity_change: number;
  }) {
    const newStockQuantity = await this.productService.updateStock(
      data.product_id,
      data.quantity_change,
    );
    return { new_stock_quantity: newStockQuantity };
  }

  @GrpcMethod('ProductService', 'SeedProducts')
  async seedProducts() {
    const result = await this.productService.seed();
    return { message: result };
  }

  private transformProductToGrpc(product: any) {
    return {
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      stock_quantity: product.stockQuantity,
      category: product.category,
      images:
        product.images?.map((img) => ({
          id: img.id,
          url: img.url,
        })) || [],
      created_at: product.createdAt?.toISOString(),
      updated_at: product.updatedAt?.toISOString(),
    };
  }
}
