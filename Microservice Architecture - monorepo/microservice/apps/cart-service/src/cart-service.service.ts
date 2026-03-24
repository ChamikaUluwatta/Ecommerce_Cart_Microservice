import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Inject,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { ClientGrpc } from '@nestjs/microservices';
import { Cart } from './entities/cart.entity';
import { CartItem } from './entities/cartItems.entity';
import { Observable } from 'rxjs';

interface ProductService {
  getProduct(data: { id: number }): Observable<any>;
}

interface UserService {
  getUser(data: { id: number }): Observable<any>;
}

@Injectable()
export class CartService {
  private productService: ProductService;
  private userService: UserService;

  constructor(
    @InjectRepository(Cart)
    private cartRepository: Repository<Cart>,
    @InjectRepository(CartItem)
    private cartItemRepository: Repository<CartItem>,
    @Inject('PRODUCT_SERVICE') private productClient: ClientGrpc,
    @Inject('USER_SERVICE') private userClient: ClientGrpc,
  ) {}

  onModuleInit() {
    this.productService =
      this.productClient.getService<ProductService>('ProductService');
    this.userService = this.userClient.getService<UserService>('UserService');
  }

  async getCartByUserId(userId: number): Promise<Cart> {
    let cart = await this.cartRepository.findOne({
      where: { userId, status: 'active' },
      relations: ['items'],
    });

    if (!cart) {
      try {
        await this.userService.getUser({ id: userId }).toPromise();
      } catch (error) {
        throw new NotFoundException('User not found');
      }

      cart = this.cartRepository.create({
        userId,
        items: [],
        status: 'active',
        totalAmount: 0,
      });
      cart = await this.cartRepository.save(cart);
    }

    const cartWithProducts = { ...cart, items: <any[]>[] };
    for (const item of cart.items) {
      try {
        const productResponse = await this.productService
          .getProduct({ id: item.productId })
          .toPromise();
        cartWithProducts.items.push({
          ...item,
          product: productResponse.product,
        });
      } catch (error) {
        console.error(`Failed to fetch product ${item.productId}:`, error);
        cartWithProducts.items.push(item);
      }
    }

    return cartWithProducts;
  }

  async addToCart(
    userId: number,
    productId: number,
    quantity: number,
  ): Promise<Cart> {
    if (quantity <= 0) {
      throw new BadRequestException('Quantity must be greater than 0');
    }

    let productResponse;
    try {
      productResponse = await this.productService
        .getProduct({ id: productId })
        .toPromise();
    } catch (error) {
      throw new NotFoundException('Product not found');
    }

    const product = productResponse.product;

    if (product.stock_quantity < quantity) {
      throw new BadRequestException('Insufficient stock');
    }

    let cart = await this.cartRepository.findOne({
      where: { userId, status: 'active' },
      relations: ['items'],
    });

    if (!cart) {
      cart = await this.getCartByUserId(userId);
    }

    const existingItem = cart.items.find(
      (item) => item.productId === productId,
    );

    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity;
      if (product.stock_quantity < newQuantity) {
        throw new BadRequestException(
          'Insufficient stock for the requested quantity',
        );
      }

      existingItem.quantity = newQuantity;
      existingItem.totalPrice = existingItem.unitPrice * newQuantity;
      await this.cartItemRepository.save(existingItem);
    } else {
      const cartItem = this.cartItemRepository.create({
        cart,
        productId,
        quantity,
        unitPrice: product.price,
        totalPrice: product.price * quantity,
      });
      await this.cartItemRepository.save(cartItem);
      cart.items.push(cartItem);
    }

    cart.totalAmount = cart.items.reduce(
      (total, item) => total + item.totalPrice,
      0,
    );
    await this.cartRepository.save(cart);

    return this.getCartByUserId(userId);
  }

  async updateCartItem(cartItemId: number, quantity: number): Promise<Cart> {
    if (quantity <= 0) {
      throw new BadRequestException('Quantity must be greater than 0');
    }

    const cartItem = await this.cartItemRepository.findOne({
      where: { id: cartItemId },
      relations: ['cart'],
    });

    if (!cartItem) {
      throw new NotFoundException('Cart item not found');
    }

    try {
      const productResponse = await this.productService
        .getProduct({ id: cartItem.productId })
        .toPromise();
      const product = productResponse.product;

      if (product.stock_quantity < quantity) {
        throw new BadRequestException('Insufficient stock');
      }
    } catch (error) {
      throw new NotFoundException('Product not found');
    }

    cartItem.quantity = quantity;
    cartItem.totalPrice = cartItem.unitPrice * quantity;
    await this.cartItemRepository.save(cartItem);

    const cart = await this.cartRepository.findOne({
      where: { id: cartItem.cart.id },
      relations: ['items'],
    });

    if (cart) {
      cart.totalAmount = cart.items.reduce(
        (total, item) => total + item.totalPrice,
        0,
      );
      await this.cartRepository.save(cart);
      return this.getCartByUserId(cart.userId);
    }

    throw new NotFoundException('Cart not found');
  }

  async removeFromCart(cartItemId: number): Promise<Cart> {
    const cartItem = await this.cartItemRepository.findOne({
      where: { id: cartItemId },
      relations: ['cart'],
    });

    if (!cartItem) {
      throw new NotFoundException('Cart item not found');
    }

    const cartId = cartItem.cart.id;
    const userId = cartItem.cart.userId;

    await this.cartItemRepository.remove(cartItem);

    const cart = await this.cartRepository.findOne({
      where: { id: cartId },
      relations: ['items'],
    });

    if (cart) {
      cart.totalAmount = cart.items.reduce(
        (total, item) => total + item.totalPrice,
        0,
      );
      await this.cartRepository.save(cart);

      return this.getCartByUserId(userId);
    }

    throw new NotFoundException('Cart not found');
  }

  async clearCart(userId: number): Promise<void> {
    const cart = await this.cartRepository.findOne({
      where: { userId, status: 'active' },
      relations: ['items'],
    });

    if (cart) {
      await this.cartItemRepository.remove(cart.items);
      cart.totalAmount = 0;
      await this.cartRepository.save(cart);
    }
  }
}
