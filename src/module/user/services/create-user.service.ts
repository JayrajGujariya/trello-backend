import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateUserDto } from '../dto/request-dto/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { QueryFailedError, Repository } from 'typeorm';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { CreateUserResponseDto } from '../dto/response-dto/create-user-response.dto';
import { generateHash } from '../../../utils/generate_hash';

@Injectable()
export class CreateUserService {
  constructor(
    @InjectRepository(User)
    private userReposetory: Repository<User>,
  ) {}
  async create(createUserDto: CreateUserDto) {
    try {
      let hash_password = await generateHash(createUserDto.password);
      createUserDto = {
        ...createUserDto,
        password: hash_password,
      };
      let result = await this.userReposetory.save(createUserDto);
      return result;
    } catch (err) {
      if (err instanceof QueryFailedError) {
        const pgError = err.driverError;
        if (pgError.table === 'user' && pgError.constraint?.startsWith('UQ_')) {
          if (pgError.detail?.includes('email')) {
            throw new BadRequestException(
              'User with this email already exists',
            );
          }
        }
      }
      throw new InternalServerErrorException('An unexpected error occurred');
    }
  }
}
