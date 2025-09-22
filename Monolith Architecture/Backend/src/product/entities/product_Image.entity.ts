import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Product } from './product.entity';

@Entity()
export class ProductImage {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  url: string;

  @Column()
  altText: string;

  @ManyToOne(() => Product, (product) => product.images)
  productId: Product;

  @Column({ default: false })
  is_main: boolean;

  @Column()
  createdAt: Date;

  @Column()
  updatedAt: Date;
}
