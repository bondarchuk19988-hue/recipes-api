import { Body, Controller, Post } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity.js';
import { UserDto } from './user.dto.js';

@Controller('users')
export class UsersController {
  constructor(@InjectRepository(User) private usersRepository: Repository<User>) {}

  @Post('register')
  register(@Body() dto: UserDto) {
    return this.usersRepository.save(dto);
  }
}
