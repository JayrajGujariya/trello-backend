import { InjectRepository } from '@nestjs/typeorm';
import { Role } from '../entities/role.entity';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';

export class GetRoleByIdService {
  constructor(
    @InjectRepository(Role)
    private roleRepository: Repository<Role>,
  ) {}
  async findOne(id: number) {
    try {
      const result = await this.roleRepository.findOneBy({
        id: id,
      });
      if (!result) throw new NotFoundException('Role not found');
      return result;
    } catch (err) {
      if (err instanceof NotFoundException) throw err;
      throw new NotFoundException('Failed to retrive role');
    }
  }
}
