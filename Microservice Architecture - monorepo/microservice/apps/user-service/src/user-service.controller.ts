import { Controller, NotFoundException } from '@nestjs/common';
import { GrpcMethod, RpcException } from '@nestjs/microservices';
import { UserService } from './user-service.service';

@Controller()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @GrpcMethod('UserService', 'GetUser')
  async getUser(data: { id: number }) {
    try {
      const user = await this.userService.findOne(data.id);
      return { user: this.transformUserToGrpc(user) };
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw new RpcException(error.message);
      }
      throw error;
    }
  }

  @GrpcMethod('UserService', 'GetUserByEmail')
  async getUserByEmail(data: { email: string }) {
    try {
      const user = await this.userService.findByEmail(data.email);
      return { user: this.transformUserToGrpc(user) };
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw new RpcException(error.message);
      }
      throw error;
    }
  }

  @GrpcMethod('UserService', 'CreateUser')
  async createUser(data: {
    email: string;
    first_name: string;
    last_name: string;
    phone?: string;
    addresses?: Array<{
      street: string;
      city: string;
      state: string;
      zip_code: string;
      country: string;
      is_default?: boolean;
    }>;
  }) {
    const addressData =
      data.addresses?.map((addr) => ({
        street: addr.street,
        city: addr.city,
        state: addr.state,
        zipCode: addr.zip_code,
        country: addr.country,
        isDefault: addr.is_default || false,
      })) || [];

    const user = await this.userService.create(
      {
        email: data.email,
        firstName: data.first_name,
        lastName: data.last_name,
        phone: data.phone,
      },
      addressData,
    );

    return { user: this.transformUserToGrpc(user) };
  }

  @GrpcMethod('UserService', 'UpdateUser')
  async updateUser(data: {
    id: number;
    email?: string;
    first_name?: string;
    last_name?: string;
    phone?: string;
    addresses?: Array<{
      street: string;
      city: string;
      state: string;
      zip_code: string;
      country: string;
      is_default?: boolean;
    }>;
  }) {
    const updateData: any = {};
    if (data.email) updateData.email = data.email;
    if (data.first_name) updateData.firstName = data.first_name;
    if (data.last_name) updateData.lastName = data.last_name;
    if (data.phone) updateData.phone = data.phone;

    const addressData = data.addresses?.map((addr) => ({
      street: addr.street,
      city: addr.city,
      state: addr.state,
      zipCode: addr.zip_code,
      country: addr.country,
      isDefault: addr.is_default || false,
    }));

    const user = await this.userService.update(
      data.id,
      updateData,
      addressData,
    );
    return { user: this.transformUserToGrpc(user) };
  }

  @GrpcMethod('UserService', 'DeleteUser')
  async deleteUser(data: { id: number }) {
    await this.userService.remove(data.id);
    return { success: true };
  }

  private transformUserToGrpc(user: any) {
    return {
      id: user.id,
      email: user.email,
      first_name: user.firstName,
      last_name: user.lastName,
      phone: user.phone,
      addresses:
        user.addresses?.map((addr) => ({
          id: addr.id,
          street: addr.street,
          city: addr.city,
          state: addr.state,
          zip_code: addr.zipCode,
          country: addr.country,
          is_default: addr.isDefault,
        })) || [],
      created_at: user.createdAt?.toISOString(),
      updated_at: user.updatedAt?.toISOString(),
    };
  }
}
