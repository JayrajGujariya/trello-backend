import { InjectRepository } from '@nestjs/typeorm';
import { Role } from '../entities/role.entity';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';

export class GetAllRoleService {
  constructor(
    @InjectRepository(Role)
    private roleRepository: Repository<Role>,
  ) {}
  async findAll() {
    try {
      const result = await this.roleRepository.find();
      if (result.length === 0) {
        throw new NotFoundException('No role found');
      }
      return result;
    } catch (err) {
      if (err instanceof NotFoundException) throw err;
      throw new NotFoundException('Failed to retrive role');
    }
  }
}
