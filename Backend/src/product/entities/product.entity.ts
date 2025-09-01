import { CartItem } from "src/cart/entities/cartItems.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Product{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    description: string;

    @Column("decimal", { precision: 10, scale: 2 })
    price: number;

    @OneToMany(()=> CartItem, (cartItem) => cartItem.products)
    cartItems: CartItem[];

    @Column()
    createdAt: Date;

    @Column()
    updatedAt: Date;
}