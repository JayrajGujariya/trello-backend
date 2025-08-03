import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Repository } from 'typeorm';
import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class FindUserByEmailService {
  constructor(
    @InjectRepository(User)
    private userReposetory: Repository<User>,
  ) {}
  async findUserByEmail(email: string) {
    try {
      let result = await this.userReposetory.findOne({
        relations: ['role'],
        where: {
          email: email,
        },
      });
      if (!result) throw new UnauthorizedException('Invalid credentials');
      return result;
    } catch (error) {
      if (error instanceof UnauthorizedException) throw error;
      throw new Error('Internal Server Error');
    }
  }
}
