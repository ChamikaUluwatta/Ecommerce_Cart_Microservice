import { Controller, Get, Post, Put, Delete, Body, Param, Inject } from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

interface UserService {
  getUser(data: { id: number }): Observable<any>;
  createUser(data: {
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
  }): Observable<any>;
  updateUser(data: {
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
  }): Observable<any>;
  deleteUser(data: { id: number }): Observable<any>;
  getUserByEmail(data: { email: string }): Observable<any>;
}

@Controller('users')
export class UserController {
  private userService: UserService;

  constructor(@Inject('USER_SERVICE') private client: ClientGrpc) {}

  onModuleInit() {
    this.userService = this.client.getService<UserService>('UserService');
  }

  @Get(':id')
  getUser(@Param('id') id: string): Observable<any> {
    return this.userService.getUser({ id: parseInt(id) });
  }

  @Get('email/:email')
  getUserByEmail(@Param('email') email: string): Observable<any> {
    return this.userService.getUserByEmail({ email });
  }

  @Post()
  createUser(@Body() body: {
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
  }): Observable<any> {
    return this.userService.createUser(body);
  }

  @Put(':id')
  updateUser(
    @Param('id') id: string,
    @Body() body: {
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
    }
  ): Observable<any> {
    return this.userService.updateUser({ id: parseInt(id), ...body });
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string): Observable<any> {
    return this.userService.deleteUser({ id: parseInt(id) });
  }
}
