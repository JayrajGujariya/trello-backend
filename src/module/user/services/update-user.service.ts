import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Repository } from 'typeorm';
import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { UpdateUserDto } from '../dto/request-dto/update-user.dto';

@Injectable()
export class UpdateUserService {
  constructor(
    @InjectRepository(User)
    private userReposetory: Repository<User>,
  ) {}
  async updateUserDetails(email: string, updateUserDto: UpdateUserDto) {
    try {
      let result = await this.userReposetory.update(
        {
          email: email,
        },
        updateUserDto,
      );
      if (result.affected == 0)
        throw new NotFoundException('Please enter valid email');
      return { message: 'Profile update successfully' };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to update Profile');
    }
  }
}
