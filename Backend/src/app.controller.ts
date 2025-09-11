import { Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { SeedService } from './seed/seed.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly seedService: SeedService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  // Seed the database for testing
  @Post('seed')
  async seedDatabase() {
    const products = await this.seedService.run();
    return {
      message: 'Database seeded successfully',
      productsCreated: products.length,
    };
  }
}
