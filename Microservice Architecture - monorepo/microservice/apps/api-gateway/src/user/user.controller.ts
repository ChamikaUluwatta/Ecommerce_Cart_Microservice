import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Inject,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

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
    return this.userService.getUser({ id: parseInt(id) }).pipe(
      catchError((error) => {
        return throwError(
          () =>
            new HttpException(
              { statusCode: 404, message: error.message || 'User not found' },
              HttpStatus.NOT_FOUND,
            ),
        );
      }),
    );
  }

  @Get('email/:email')
  getUserByEmail(@Param('email') email: string): Observable<any> {
    return this.userService.getUserByEmail({ email }).pipe(
      catchError((error) => {
        return throwError(
          () =>
            new HttpException(
              { statusCode: 404, message: error.message || 'User not found' },
              HttpStatus.NOT_FOUND,
            ),
        );
      }),
    );
  }

  @Post()
  createUser(
    @Body()
    body: {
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
    },
  ): Observable<any> {
    return this.userService.createUser(body).pipe(
      catchError((error) => {
        return throwError(
          () =>
            new HttpException(
              {
                statusCode: 400,
                message: error.message || 'Failed to create user',
              },
              HttpStatus.BAD_REQUEST,
            ),
        );
      }),
    );
  }

  @Put(':id')
  updateUser(
    @Param('id') id: string,
    @Body()
    body: {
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
    },
  ): Observable<any> {
    const data = { id: parseInt(id), ...body };
    return this.userService.updateUser(data).pipe(
      catchError((error) => {
        return throwError(
          () =>
            new HttpException(
              {
                statusCode: 400,
                message: error.message || 'Failed to update user',
              },
              HttpStatus.BAD_REQUEST,
            ),
        );
      }),
    );
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string): Observable<any> {
    return this.userService.deleteUser({ id: parseInt(id) }).pipe(
      catchError((error) => {
        return throwError(
          () =>
            new HttpException(
              { statusCode: 404, message: error.message || 'User not found' },
              HttpStatus.NOT_FOUND,
            ),
        );
      }),
    );
  }
}
