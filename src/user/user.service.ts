import { Injectable, NotFoundException } from '@nestjs/common';
import { LoggerService } from './user.logger';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

export interface User {
  id: number;
  name: string;
  email: string;
}
@Injectable()
export class UserService {
  constructor(private readonly logger: LoggerService) {}

  private users: User[] = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
    { id: 2, name: 'Andre', email: 'andre@example.com' },
  ];

  findAllUsers(name: string = '') {
    this.logger.log(`Finding all users`);
    return this.users.filter((user) =>
      user.name.toLowerCase().includes(name.toLowerCase()),
    );
  }

  findOneUser(id: number) {
    this.logger.log(`Finding user with id: ${id}`);
    const user = this.users.find((user) => user.id === id);
    if (!user) {
      throw new NotFoundException(`User with not found`);
    }
    return user;
  }

  createUser(dto: CreateUserDto) {
    const newUser: User = {
      id: this.users.length + 1,
      name: dto.name,
      email: '',
    };
    this.users.push(newUser);
    return newUser;
  }

  updateUser(id: number, dto: UpdateUserDto) {
    this.logger.log(`Updating user ${id}`);

    const index = this.users.findIndex((user) => user.id === id);
    if (index === -1) return null;

    this.users[index] = {
      ...this.users[index],
      ...dto,
    };

    return this.users[index];
  }

  deleteUser(id: number) {
    const userIndex = this.users.findIndex((user) => user.id === id);
    if (userIndex === -1) {
      return null;
    }
    const deletedUser = this.users.splice(userIndex, 1)[0];
    this.logger.log(`Deleted user with id: ${id}`);
    return deletedUser;
  }
}
