import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, HttpStatus, HttpCode } from '@nestjs/common';
import { CartService } from './cart-service.service';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get('user/:userId')
  async getUserCart(@Param('userId', ParseIntPipe) userId: number) {
    return await this.cartService.getCartByUserId(userId);
  }

  @Post('user/:userId/items')
  async addToCart(
    @Param('userId', ParseIntPipe) userId: number,
    @Body() addToCartDto: AddToCartDto
  ) {
    return await this.cartService.addToCart(userId, addToCartDto.productId, addToCartDto.quantity);
  }

  @Patch('user/:userId/items/:productId')
  async updateCartItem(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('productId', ParseIntPipe) productId: number,
    @Body() updateCartItemDto: UpdateCartItemDto
  ) {
    return await this.cartService.updateCartItemQuantity(userId, productId, updateCartItemDto.quantity);
  }

  @Delete('user/:userId/items/:productId')
  async removeFromCart(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('productId', ParseIntPipe) productId: number
  ) {
    return await this.cartService.removeFromCart(userId, productId);
  }

  @Delete('user/:userId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async clearCart(@Param('userId', ParseIntPipe) userId: number) {
    return await this.cartService.clearCart(userId);
  }

  @Get('user/:userId/total')
  async getCartTotal(@Param('userId', ParseIntPipe) userId: number) {
    return await this.cartService.getCartTotal(userId);
  }
}
