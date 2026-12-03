import { Body, Controller, Post } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import bcrypt from 'bcrypt';
import { User } from './user.entity.js';
import { UserDto } from './user.dto.js';

@Controller('users')
export class UsersController {
  constructor(@InjectRepository(User) private usersRepository: Repository<User>) {}

  @Post('register')
  async register(@Body() dto: UserDto) {
    dto.password = await bcrypt.hash(dto.password, 10);
    return this.usersRepository.save(dto);
  }
}
