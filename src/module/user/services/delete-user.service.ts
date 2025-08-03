import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Repository } from 'typeorm';
import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';

@Injectable()
export class DeleteUserService {
  constructor(
    @InjectRepository(User)
    private userReposetory: Repository<User>,
  ) {}
  async remove(id: number) {
    try {
      let user = await this.userReposetory.findOne({
        where: {
          id,
        },
        relations: ['leaveRequests'],
        withDeleted: false,
      });
      if (user) {
        await this.userReposetory.softRemove(user);
        return {
          message: 'Your account has been deleted',
        };
      } else {
        const result = await this.userReposetory.softDelete(id);
        if (result.affected === 0)
          throw new NotFoundException('User not found');
        return {
          message: 'Your account has been deleted',
        };
      }
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to delete user');
    }
  }
}
