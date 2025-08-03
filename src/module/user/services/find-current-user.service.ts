import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Repository } from 'typeorm';
import { Injectable, NotFoundException } from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class FindCurrentUserService {
  constructor(
    @InjectRepository(User)
    private userReposetory: Repository<User>,
  ) {}

  async findOne(request: Request) {
    try {
      let result = await this.userReposetory.findOneBy({
        id: request['user'].id,
      });
      if (!result) throw new NotFoundException('User not found');
      return result.firstName;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new NotFoundException('Failed to retrive user');
    }
  }
}
