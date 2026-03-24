import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  Inject,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

interface ProductService {
  getProduct(data: { id: number }): Observable<any>;
  getProducts(data: {
    page?: number;
    limit?: number;
    category?: string;
  }): Observable<any>;
  createProduct(data: {
    name: string;
    description: string;
    price: number;
    stock_quantity: number;
    category: string;
    image_urls: string[];
  }): Observable<any>;
  updateProduct(data: {
    id: number;
    name?: string;
    description?: string;
    price?: number;
    stock_quantity?: number;
    category?: string;
    image_urls?: string[];
  }): Observable<any>;
  deleteProduct(data: { id: number }): Observable<any>;
  SeedProducts(data: {}): Observable<string>;
}

@Controller('products')
export class ProductController {
  private productService: ProductService;

  constructor(@Inject('PRODUCT_SERVICE') private client: ClientGrpc) {}

  onModuleInit() {
    this.productService =
      this.client.getService<ProductService>('ProductService');
  }

  @Get()
  getProducts(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('category') category?: string,
  ): Observable<any> {
    return this.productService.getProducts({
      page: page ? parseInt(page) : undefined,
      limit: limit ? parseInt(limit) : undefined,
      category,
    });
  }

  @Get(':id')
  getProduct(@Param('id') id: string): Observable<any> {
    return this.productService.getProduct({ id: parseInt(id) }).pipe(
      catchError((error) => {
        return throwError(
          () =>
            new HttpException(
              {
                statusCode: 404,
                message: error.message || 'Product not found',
              },
              HttpStatus.NOT_FOUND,
            ),
        );
      }),
    );
  }

  @Post()
  createProduct(
    @Body()
    body: {
      name: string;
      description: string;
      price: number;
      stock_quantity: number;
      category: string;
      image_urls: string[];
    },
  ): Observable<any> {
    return this.productService.createProduct(body).pipe(
      catchError((error) => {
        return throwError(
          () =>
            new HttpException(
              {
                statusCode: 400,
                message: error.message || 'Failed to create product',
              },
              HttpStatus.BAD_REQUEST,
            ),
        );
      }),
    );
  }

  @Put(':id')
  updateProduct(
    @Param('id') id: string,
    @Body()
    body: {
      name?: string;
      description?: string;
      price?: number;
      stock_quantity?: number;
      category?: string;
      image_urls?: string[];
    },
  ): Observable<any> {
    const data = { id: parseInt(id), ...body };
    return this.productService.updateProduct(data).pipe(
      catchError((error) => {
        return throwError(
          () =>
            new HttpException(
              {
                statusCode: 404,
                message: error.message || 'Product not found',
              },
              HttpStatus.NOT_FOUND,
            ),
        );
      }),
    );
  }

  @Delete(':id')
  deleteProduct(@Param('id') id: string): Observable<any> {
    return this.productService.deleteProduct({ id: parseInt(id) }).pipe(
      catchError((error) => {
        return throwError(
          () =>
            new HttpException(
              {
                statusCode: 404,
                message: error.message || 'Product not found',
              },
              HttpStatus.NOT_FOUND,
            ),
        );
      }),
    );
  }

  @Post('seed')
  seedProducts(): Observable<string> {
    return this.productService.SeedProducts({});
  }
}
