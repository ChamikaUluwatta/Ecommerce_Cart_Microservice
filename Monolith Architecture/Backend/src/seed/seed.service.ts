import { Injectable } from '@nestjs/common';
import { Product } from 'src/product/entities/product.entity';
import { ProductImage } from 'src/product/entities/product_Image.entity';
import { CartItem } from 'src/cart/entities/cartItems.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class SeedService {
  constructor(
    @InjectRepository(Product)
    private productRepo: Repository<Product>,
    @InjectRepository(ProductImage)
    private productImageRepo: Repository<ProductImage>,
    @InjectRepository(CartItem)
    private cartItemRepo: Repository<CartItem>,
  ) {}

  private mockProducts = [
    {
      name: 'Slides',
      description:
        "Simple, minimal and comfortable, these slides feature a classic design in the perfect shade of iron. Whether you're just lounging around the house or running errands, these slides will offer all-day comfort.",
      price: 25.0,
      image_url:
        'https://cdn.shopify.com/s/files/1/0688/1755/1382/products/slides.jpg?v=1675447358',
      alt_text: 'A pair of comfortable slides in iron color',
    },
    {
      name: 'Sweatpants',
      description:
        'Soft and comfortable sweatpants in stylish shades. They are perfect for lounging with their cozy stretch fabric that offers just the right amount of warmth. Enjoy the ultimate relaxation experience!',
      price: 35.0,
      image_url:
        'https://cdn.shopify.com/s/files/1/0688/1755/1382/products/GreenSweatpants01.jpg?v=1675455387',
      alt_text: 'Soft and comfortable green sweatpants',
    },
    {
      name: "Men's T-shirt",
      description:
        'Crafted from organic cotton, this classic T-shirt features a relaxed fit, crew neckline and timeless look. Enjoy the breathable comfort of 100% organic cotton.',
      price: 40.0,
      image_url:
        'https://cdn.shopify.com/s/files/1/0688/1755/1382/products/GreenTshirt01.jpg?v=1675455410',
      alt_text: "Men's organic cotton T-shirt in green",
    },
    {
      name: 'Hoodie',
      description:
        "This hoodie is the perfect choice for comfort and warmth. Meticulously crafted from 100% cotton, the hoodie features a soft, plush fleece interior and a unisex sizing design. Soft and lightweight, it's sure to be your go-to for chilly days.",
      price: 90.0,
      image_url:
        'https://cdn.shopify.com/s/files/1/0688/1755/1382/products/GreenHoodie01.jpg?v=1739549220',
      alt_text: 'Soft cotton hoodie in green',
    },
    {
      name: 'Soft Cotton Hoodie in Jam',
      description:
        "This hoodie is the perfect choice for comfort and warmth. Meticulously crafted from 100% cotton, the hoodie features a soft, plush fleece interior and a unisex sizing design. Soft and lightweight, it's sure to be your go-to for chilly days.",
      price: 90.0,
      image_url:
        'https://cdn.shopify.com/s/files/1/0688/1755/1382/products/RedHoodie01.jpg?v=1739548873',
      alt_text: 'Soft cotton hoodie in jam red color',
    },
    {
      name: 'Soft Cotton Hoodie in Clay',
      description:
        "This hoodie is the perfect choice for comfort and warmth. Meticulously crafted from 100% cotton, the hoodie features a soft, plush fleece interior and a unisex sizing design. Soft and lightweight, it's sure to be your go-to for chilly days.",
      price: 90.0,
      image_url:
        'https://cdn.shopify.com/s/files/1/0688/1755/1382/products/ClayHoodie01.jpg?v=1739548707',
      alt_text: 'Soft cotton hoodie in clay color',
    },
    {
      name: 'Soft Cotton Hoodie in Ocean',
      description:
        "This hoodie is the perfect choice for comfort and warmth. Meticulously crafted from 100% cotton, the hoodie features a soft, plush fleece interior and a unisex sizing design. Soft and lightweight, it's sure to be your go-to for chilly days.",
      price: 90.0,
      image_url:
        'https://cdn.shopify.com/s/files/1/0688/1755/1382/products/OceanHoodie01.jpg?v=1739548678',
      alt_text: 'Soft cotton hoodie in ocean blue color',
    },
    {
      name: 'Soft Cotton Hoodie in Violet',
      description:
        "This hoodie is the perfect choice for comfort and warmth. Meticulously crafted from 100% cotton, the hoodie features a soft, plush fleece interior and a unisex sizing design. Soft and lightweight, it's sure to be your go-to for chilly days.",
      price: 90.0,
      image_url:
        'https://cdn.shopify.com/s/files/1/0688/1755/1382/products/PurpleHoodie01.jpg?v=1739548486',
      alt_text: 'Soft cotton hoodie in violet color',
    },
    {
      name: 'Soft Cotton Hoodie in Green',
      description:
        "This hoodie is the perfect choice for comfort and warmth. Meticulously crafted from 100% cotton, the hoodie features a soft, plush fleece interior and a unisex sizing design. Soft and lightweight, it's sure to be your go-to for chilly days.",
      price: 90.0,
      image_url:
        'https://cdn.shopify.com/s/files/1/0688/1755/1382/products/1_72ff506b-b5ff-43a0-bc65-9174c99d3d31.png?v=1675117122',
      alt_text: 'Soft cotton hoodie in green',
    },
    {
      name: "Men's Crewneck",
      description:
        "This high-quality crewneck is perfect for your everyday look. Made with 100% cotton, it's soft, comfortable, and undeniably stylish. Full sleeved for a classic look and effortlessly versatile, this cotton crewneck is a must-have in any wardrobe.",
      price: 120.0,
      image_url:
        'https://cdn.shopify.com/s/files/1/0688/1755/1382/products/GreenMenscrew01.jpg?v=1675454919',
      alt_text: "Men's cotton crewneck sweater in green",
    },
    {
      name: "Women's Crewneck",
      description:
        "This high-quality crewneck is perfect for your everyday look. Made with 100% cotton, it's soft, comfortable, and undeniably stylish. Full sleeved for a classic look and effortlessly versatile, this cotton crewneck is a must-have in any wardrobe.",
      price: 120.0,
      image_url:
        'https://cdn.shopify.com/s/files/1/0688/1755/1382/products/GreenWomenscrew01.jpg?v=1675453375',
      alt_text: "Women's cotton crewneck sweater in green",
    },
    {
      name: "Women's T-shirt",
      description:
        'Crafted from organic cotton, this classic T-shirt features a relaxed fit, crew neckline and timeless look. Enjoy the breathable comfort of 100% organic cotton.',
      price: 40.0,
      image_url:
        'https://cdn.shopify.com/s/files/1/0688/1755/1382/products/GreenWomensTshirt01.jpg?v=1675463247',
      alt_text: "Women's organic cotton T-shirt in green",
    },
    {
      name: 'Canvas Sneakers',
      description:
        'These high-quality canvas sneakers offer a comfortable fit and superior breathability, thanks to their cushioning midsoles and durable construction. An array of stylish colors adds to the appeal, making them perfect for casual wear. Slip them on and enjoy reliable performance and style that lasts.',
      price: 40.0,
      image_url:
        'https://cdn.shopify.com/s/files/1/0688/1755/1382/products/GreenCanvasSneaker01.jpg?v=1675454881',
      alt_text: 'Canvas sneakers in green',
    },
    {
      name: 'Frontpack',
      description:
        "This frontpack is the perfect combination of form and function, with a modern, sporty design and patented technology that enables you to easily carry numerous items on the go. It's light, comfortable and has adjustable straps to fit all body types. Plus, its water-resistant outer shell ensures your items stay dry and secure.",
      price: 200.0,
      image_url:
        'https://cdn.shopify.com/s/files/1/0688/1755/1382/products/GreenFrontpack.jpg?v=1675455064',
      alt_text: 'Green sporty frontpack',
    },
    {
      name: 'Half Zip',
      description:
        'This half zip athletic sweatshirt is designed for optimum comfort and convenience. The half zip provides easy access to slip on and off, and the lightweight fabric is breathable and flexible, ideal for active pursuits. Perfect for athletes of all levels.',
      price: 100.0,
      image_url:
        'https://cdn.shopify.com/s/files/1/0688/1755/1382/products/GreenHalfzip01.jpg?v=1675455104',
      alt_text: 'Athletic half zip sweatshirt in green',
    },
    {
      name: 'Leggings',
      description:
        'These sporty and lightweight leggings are designed for comfort and ease of movement. Its moisture-wicking fabric and strong seams keep you feeling cool and secure. Available in an array of colors, these leggings are an ideal choice to look stylish while exercising.',
      price: 20.0,
      image_url:
        'https://cdn.shopify.com/s/files/1/0688/1755/1382/products/GreenLeggings03.jpg?v=1675455256',
      alt_text: 'Sporty green leggings',
    },
    {
      name: 'Light Puffer',
      description:
        'This light puffer vest is made from durable nylon and will keep you dry and comfortable in all weather. Its light coating provides reliable protection from wind and rain, and its versatile fit offers maximum mobility. Perfect for moderate temperatures and varied conditions.',
      price: 80.0,
      image_url:
        'https://cdn.shopify.com/s/files/1/0688/1755/1382/products/green.jpg?v=1675459832',
      alt_text: 'Light green puffer vest',
    },
    {
      name: 'Puffer',
      description:
        'This light puffer vest is made from durable nylon and will keep you dry and comfortable in all weather. Its light coating provides reliable protection from wind and rain, and its versatile fit offers maximum mobility. Perfect for moderate temperatures and varied conditions.',
      price: 80.0,
      image_url:
        'https://cdn.shopify.com/s/files/1/0688/1755/1382/products/GreenPuffer01.jpg?v=1675455329',
      alt_text: 'Green puffer vest',
    },
    {
      name: 'Puffer Jacket',
      description:
        'This light puffer jacket is made from durable nylon and will keep you dry and comfortable in all weather. Its light coating provides reliable protection from wind and rain, and its versatile fit offers maximum mobility. Perfect for moderate temperatures and varied conditions.',
      price: 90.0,
      image_url:
        'https://cdn.shopify.com/s/files/1/0688/1755/1382/products/GreenPufferjacket01.jpg?v=1675455364',
      alt_text: 'Green puffer jacket',
    },
    {
      name: 'Shorts',
      description:
        'These shorts are designed to help you reach peak performance. Constructed with high performance nylon fabric in a variety of shades, they are built to last and provide maximum comfort.',
      price: 45.0,
      image_url:
        'https://cdn.shopify.com/s/files/1/0688/1755/1382/products/GreenShorts.jpg?v=1675462426',
      alt_text: 'High performance green shorts',
    },
  ];

  async run() {
    console.log('Starting seed process...');
    await this.productRepo.query(`
        DO $$ 
        DECLARE
            tables CURSOR FOR 
                SELECT tablename FROM pg_tables
                WHERE schemaname = 'public';
        BEGIN
            FOR table_record IN tables LOOP
                EXECUTE 'TRUNCATE TABLE ' || quote_ident(table_record.tablename) || ' CASCADE';
            END LOOP;
        END $$;
    `);

    console.log('Existing data cleared.');

    const currentDate = new Date();

    const productsToSave = this.mockProducts.map((mockProduct) => {
      const product = this.productRepo.create({
        name: mockProduct.name,
        description: mockProduct.description,
        price: mockProduct.price,
        createdAt: currentDate,
        updatedAt: currentDate,
        images: [
          this.productImageRepo.create({
            url: mockProduct.image_url,
            altText: mockProduct.alt_text,
            is_main: true,
            createdAt: currentDate,
            updatedAt: currentDate,
          }),
        ],
      });
      return product;
    });

    const savedProducts = await this.productRepo.save(productsToSave);
    return savedProducts;
  }
}
