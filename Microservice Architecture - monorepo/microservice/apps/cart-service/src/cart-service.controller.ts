import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { CartService } from './cart-service.service';

@Controller()
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @GrpcMethod('CartService', 'GetCart')
  async getCart(data: { user_id: number }) {
    const cart = await this.cartService.getCartByUserId(data.user_id);
    return { cart: this.transformCartToGrpc(cart) };
  }

  @GrpcMethod('CartService', 'AddToCart')
  async addToCart(data: {
    user_id: number;
    product_id: number;
    quantity: number;
  }) {
    const cart = await this.cartService.addToCart(
      data.user_id,
      data.product_id,
      data.quantity,
    );
    return { cart: this.transformCartToGrpc(cart) };
  }

  @GrpcMethod('CartService', 'UpdateCartItem')
  async updateCartItem(data: { cart_item_id: number; quantity: number }) {
    const cart = await this.cartService.updateCartItem(
      data.cart_item_id,
      data.quantity,
    );
    return { cart: this.transformCartToGrpc(cart) };
  }

  @GrpcMethod('CartService', 'RemoveFromCart')
  async removeFromCart(data: { cart_item_id: number }) {
    const cart = await this.cartService.removeFromCart(data.cart_item_id);
    return { cart: this.transformCartToGrpc(cart) };
  }

  @GrpcMethod('CartService', 'ClearCart')
  async clearCart(data: { user_id: number }) {
    await this.cartService.clearCart(data.user_id);
    return { success: true };
  }

  private transformCartToGrpc(cart: any) {
    return {
      id: cart.id,
      user_id: cart.userId,
      status: cart.status,
      total_amount: cart.totalAmount,
      items:
        cart.items?.map((item) => ({
          id: item.id,
          product_id: item.productId,
          quantity: item.quantity,
          unit_price: item.unitPrice,
          total_price: item.totalPrice,
          product: item.product
            ? {
                id: item.product.id,
                name: item.product.name,
                description: item.product.description,
                price: item.product.price,
                stock_quantity: item.product.stockQuantity,
                category: item.product.category,
                image_urls: item.product.images?.map((img) => img.url) || [],
              }
            : null,
        })) || [],
      created_at: cart.createdAt?.toISOString(),
      updated_at: cart.updatedAt?.toISOString(),
    };
  }
}
