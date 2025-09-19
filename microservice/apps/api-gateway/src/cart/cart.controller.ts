import {
  Controller,
  Get,
  Inject,
  Param,
  Put,
  Post,
  Body,
  Delete,
} from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

interface CartService {
  getCart(data: { user_id: number }): Observable<any>;
  addToCart(data: {
    user_id: number;
    product_id: number;
    quantity: number;
  }): Observable<any>;
  updateCartItem(data: {
    cart_item_id: number;
    quantity: number;
  }): Observable<any>;
  removeFromCart(data: { cart_item_id: number }): Observable<any>;
  clearCart(data: { user_id: number }): Observable<any>;
}
@Controller('cart')
export class CartController {
  private cartService: CartService;

  constructor(@Inject('CART_SERVICE') private client: ClientGrpc) {}

  onModuleInit() {
    this.cartService = this.client.getService<CartService>('CartService');
  }

  @Get(':userId')
  getCart(@Param('userId') userId: string): Observable<any> {
    return this.cartService.getCart({ user_id: parseInt(userId) });
  }
  @Post(':userId/items')
  addToCart(
    @Param('userId') userId: string,
    @Body() body: { product_id: number; quantity: number },
  ): Observable<any> {
    return this.cartService.addToCart({
      user_id: parseInt(userId),
      product_id: body.product_id,
      quantity: body.quantity,
    });
  }

  @Put('items/:itemId')
  updateCartItem(
    @Param('itemId') itemId: string,
    @Body() body: { quantity: number },
  ): Observable<any> {
    return this.cartService.updateCartItem({
      cart_item_id: parseInt(itemId),
      quantity: body.quantity,
    });
  }

  @Delete('items/:itemId')
  removeFromCart(@Param('itemId') itemId: string): Observable<any> {
    return this.cartService.removeFromCart({ cart_item_id: parseInt(itemId) });
  }

  @Delete(':userId')
  clearCart(@Param('userId') userId: string): Observable<any> {
    return this.cartService.clearCart({ user_id: parseInt(userId) });
  }
}
