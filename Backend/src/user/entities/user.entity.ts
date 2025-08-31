import { Column, PrimaryGeneratedColumn, Entity, OneToMany } from "typeorm";
import { Address } from "./address.entity";

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @OneToMany(() => Address, (address) => address.user)
  addresses: Address[];

  @Column()
  createdAt: Date;

  @Column()
  updatedAt: Date;
}
