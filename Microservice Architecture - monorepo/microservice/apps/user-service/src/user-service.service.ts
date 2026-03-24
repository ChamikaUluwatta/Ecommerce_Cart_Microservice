import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { Address } from '../entities/address.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Address)
    private addressRepository: Repository<Address>,
  ) {}

  async findAll(): Promise<User[]> {
    return await this.userRepository.find({ relations: ['addresses'] });
  }

  async findOne(id: number): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id },
      relations: ['addresses'],
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return user;
  }

  async findByEmail(email: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { email },
      relations: ['addresses'],
    });

    if (!user) {
      throw new NotFoundException(`User with email ${email} not found`);
    }

    return user;
  }

  async create(
    userData: Partial<User>,
    addressData: Partial<Address>[] = [],
  ): Promise<User> {
    const existingUser = await this.userRepository.findOne({
      where: { email: userData.email },
    });

    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    const user = this.userRepository.create(userData);
    const savedUser = await this.userRepository.save(user);

    if (addressData.length > 0) {
      const addresses = addressData.map((addr) =>
        this.addressRepository.create({ ...addr, user: savedUser }),
      );
      await this.addressRepository.save(addresses);
      savedUser.addresses = addresses;
    }

    return savedUser;
  }

  async update(
    id: number,
    userData: Partial<User>,
    addressData?: Partial<Address>[],
  ): Promise<User> {
    const user = await this.findOne(id);

    if (userData.email && userData.email !== user.email) {
      const existingUser = await this.userRepository.findOne({
        where: { email: userData.email },
      });

      if (existingUser) {
        throw new ConflictException('User with this email already exists');
      }
    }

    Object.assign(user, userData);
    await this.userRepository.save(user);

    if (addressData) {
      await this.addressRepository.delete({ user: { id } });
      if (addressData.length > 0) {
        const addresses = addressData.map((addr) =>
          this.addressRepository.create({ ...addr, user }),
        );
        await this.addressRepository.save(addresses);
        user.addresses = addresses;
      } else {
        user.addresses = [];
      }
    }

    return user;
  }

  async remove(id: number): Promise<void> {
    const user = await this.findOne(id);
    await this.userRepository.remove(user);
  }
}
