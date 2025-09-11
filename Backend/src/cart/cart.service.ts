import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cart } from './entities/cart.entity';
import { CartItem } from './entities/cartItems.entity';
import { Product } from '../product/entities/product.entity';
import { User } from '../user/entities/user.entity';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(Cart)
    private cartRepository: Repository<Cart>,
    @InjectRepository(CartItem)
    private cartItemRepository: Repository<CartItem>,
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async getCartByUserId(userId: number): Promise<Cart> {
    let cart = await this.cartRepository.findOne({
      where: { user: { id: userId }, status: 'active' },
      relations: ['items', 'items.product', 'user'],
    });

    if (!cart) {
      const user = await this.userRepository.findOne({ where: { id: userId } });
      if (!user) {
        throw new NotFoundException('User not found');
      }
      
      cart = this.cartRepository.create({
        user,
        items: [],
        status: 'active',
      });
      cart = await this.cartRepository.save(cart);
    }

    return cart;
  }

  async addToCart(userId: number, productId: number, quantity: number): Promise<Cart> {
    const product = await this.productRepository.findOne({ where: { id: productId } });
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    const cart = await this.getCartByUserId(userId);
    const existingItem = cart.items.find(item => item.product.id === productId);

    if (existingItem) {
      existingItem.quantity += quantity;
      existingItem.price_at_purchase = product.price;
      await this.cartItemRepository.save(existingItem);
    } else {
      const newCartItem = this.cartItemRepository.create({
        cart,
        product,
        quantity,
        price_at_purchase: product.price,
      });
      await this.cartItemRepository.save(newCartItem);
    }

    return this.getCartByUserId(userId);
  }

  async updateCartItemQuantity(userId: number, productId: number, quantity: number): Promise<Cart> {
    const cart = await this.getCartByUserId(userId);
    const cartItem = cart.items.find(item => item.product.id === productId);

    if (!cartItem) {
      throw new NotFoundException('Item not found in cart');
    }

    if (quantity <= 0) {
      throw new BadRequestException('Quantity must be greater than 0');
    }

    cartItem.quantity = quantity;
    await this.cartItemRepository.save(cartItem);

    return this.getCartByUserId(userId);
  }

  async removeFromCart(userId: number, productId: number): Promise<Cart> {
    const cart = await this.getCartByUserId(userId);
    const cartItem = cart.items.find(item => item.product.id === productId);

    if (!cartItem) {
      throw new NotFoundException('Item not found in cart');
    }

    await this.cartItemRepository.remove(cartItem);
    return this.getCartByUserId(userId);
  }

  async clearCart(userId: number): Promise<void> {
    const cart = await this.getCartByUserId(userId);
    
    if (cart.items.length > 0) {
      await this.cartItemRepository.remove(cart.items);
    }
  }

  async getCartTotal(userId: number): Promise<{ total: number; itemCount: number }> {
    const cart = await this.getCartByUserId(userId);
    
    const total = cart.items.reduce((sum, item) => {
      return sum + (Number(item.price_at_purchase) * item.quantity);
    }, 0);

    const itemCount = cart.items.reduce((count, item) => {
      return count + item.quantity;
    }, 0);

    return { total: Number(total.toFixed(2)), itemCount };
  }

  async findAll(): Promise<Cart[]> {
    return await this.cartRepository.find({
      relations: ['items', 'items.product', 'user'],
    });
  }

  async findOne(cartId: number): Promise<Cart> {
    const cart = await this.cartRepository.findOne({
      where: { id: cartId },
      relations: ['items', 'items.product', 'user'],
    });

    if (!cart) {
      throw new NotFoundException('Cart not found');
    }

    return cart;
  }
}
