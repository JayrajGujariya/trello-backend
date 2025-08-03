import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Repository } from 'typeorm';
import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { UpdateUserPasswordDto } from '../dto/request-dto/update-user-password.dto';
import { generateHash } from 'src/utils/generate_hash';

@Injectable()
export class UpdatePasswordService {
  constructor(
    @InjectRepository(User)
    private userReposetory: Repository<User>,
  ) {}
  async update(email: string, updatePasswordDto: UpdateUserPasswordDto) {
    try {
      let hash_password = await generateHash(updatePasswordDto.password);
      updatePasswordDto.password = hash_password;
      let result = await this.userReposetory.update(
        {
          email: email,
        },
        updatePasswordDto,
      );
      if (result.affected == 0)
        throw new NotFoundException('Please enter valid email');
      return { message: 'Password updated successfully' };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to update password');
    }
  }
}
