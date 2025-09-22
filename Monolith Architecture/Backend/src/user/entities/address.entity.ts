import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { User } from "./user.entity";

@Entity()
export class Address {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, (user) => user.addresses)
    user: User;

    @Column()
    Line1: string;

    @Column()
    Line2: string;

    @Column()
    City: string;

    @Column()
    State: string;

    @Column()
    PostalCode: string;

    @Column()
    Country: string;

    @Column({default: false})
    is_Default: boolean;
}