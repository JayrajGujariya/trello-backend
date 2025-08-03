import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Repository } from 'typeorm';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class FindAllUserService {
  constructor(
    @InjectRepository(User)
    private userReposetory: Repository<User>,
  ) {}

  async findAll() {
    try {
      let result = await this.userReposetory.find();
      if (result.length === 0) {
        throw new NotFoundException('No users found');
      }
      return result;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new NotFoundException('Failed to retrive user');
    }
  }
}
