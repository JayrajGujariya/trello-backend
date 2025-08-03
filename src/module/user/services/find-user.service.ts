import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Repository } from 'typeorm';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class FindUserByIdService {
  constructor(
    @InjectRepository(User)
    private userReposetory: Repository<User>,
  ) {}

  async findOne(id: number) {
    try {
      let result = await this.userReposetory.findOneBy({
        id: id,
      });
      if (!result) throw new NotFoundException('User not found');
      return result;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new NotFoundException('Failed to retrive user');
    }
  }
}
